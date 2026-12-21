# Ad libraries

How to find an advertiser and list its ads in each library. Every endpoint is a `GET` to
`https://api.sociavault.com` with the key in `X-API-Key`, and the fields are under `data` in the
answer. Each request costs 1 credit.

## Meta (Facebook, Instagram, Messenger, Threads)

**Find the advertiser:** `GET /v1/scrape/facebook-ad-library/search-companies` (MCP tool
`facebook_ad_library_search_companies`) with `query`, the brand name. The matches are in
`data.searchResults`, each with `page_id`, `name`, page likes `likes` and `ig_username`. Several
pages can share a name: the official one usually has by far the most likes.

**List its ads:** `GET /v1/scrape/facebook-ad-library/company-ads` (MCP tool
`facebook_ad_library_company_ads`) with `pageId`, `status=ACTIVE`, `country` (one 2-letter code,
or leave it out for all countries) and `trim=true`. `media_type` (`IMAGE`, `VIDEO` and so on) and
`language` narrow it further.

- Ads: `data.results`. The total is in `data.searchResultsCount`. For the next page, send
  `data.cursor` as `cursor` while there is one.
- Each ad: ID `ad_archive_id`, link `url`, running `is_active`, started `start_date_string`,
  end `end_date_string` (for a running ad this is today's date, not a planned end), where it
  runs `publisher_platform` (a list such as `FACEBOOK`, `INSTAGRAM`, `THREADS`), number of
  versions `collation_count`.
- The creative is under `snapshot`: text `snapshot.body.text`, headline `snapshot.title`, CTA
  `snapshot.cta_text`, destination `snapshot.link_url` and its domain `snapshot.caption`, format
  `snapshot.display_format` (such as `VIDEO`, `IMAGE`, `CAROUSEL` or `DCO`, an ad that mixes
  several versions). An ad with several cards or versions lists them in `snapshot.cards`, each
  with its own `link_url` and media.
- `spend` and `reach_estimate` are null except on political and issue ads.
- To search by keyword instead of advertiser, use `GET /v1/scrape/facebook-ad-library/search`
  (MCP tool `facebook_ad_library_search`) with `query`. Its ads are in `data.searchResults`.
- One ad in full: `GET /v1/scrape/facebook-ad-library/ad-details` (MCP tool
  `facebook_ad_library_ad_details`) with `id`. Its video's words:
  `GET /v1/scrape/facebook-ad-library/ad/transcript` (MCP tool
  `facebook_ad_library_ad_transcript`) with `id`, text in `data.transcript`, free when there's
  none.

## Google

**Find the advertiser:** `GET /v1/scrape/google-ad-library/search-advertisers` (MCP tool
`google_ad_library_search_advertisers`) with `query`. The matches are in `data.advertisers`
(`name`, `advertiser_id`, `region`) and matching domains in `data.websites` (`domain`).

**List its ads:** `GET /v1/scrape/google-ad-library/company-ads` (MCP tool
`google_ad_library_company_ads`) with `advertiser_id` or `domain`, and `start_date` set to 30
days ago (YYYY-MM-DD) to keep to recent ads. `region` limits it to one country.

- Ads: `data.ads`, about 40 a page. `data.number_of_ads_estimate` is Google's rough total. For
  the next page, send `data.cursor` as `cursor`.
- Each ad: ID `creativeId`, link `adUrl`, format `format` (`text`, `image` or `video`),
  `firstShown` and `lastShown` (ISO dates), `advertiserName`, `domain` and a preview
  `imageUrl`. An ad last shown in the past day or two is running.
- The ad's text, read from its image: `GET /v1/scrape/google-ad-library/ad-details` (MCP tool
  `google_ad_library_ad_details`) with the ad's `url`, headlines in `variations`. Fetch it only
  for new or changed ads, since each is a request.

## LinkedIn

**List its ads:** `GET /v1/scrape/linkedin-ad-library/search` (MCP tool
`linkedin_ad_library_search`) with `company` (the company name). `keyword` searches the ads'
text instead, `countries` takes codes like `US,GB`, and `startDate` set to 30 days ago keeps to
recent ads.

- Ads: `data.ads`, with the total in `data.totalAds`. For the next page, send
  `data.paginationToken` as `paginationToken` until `data.isLastPage` is true.
- Each ad: ID `id`, link `url`, text `description`, headline `headline`, format `adType` (such
  as `Single Image Ad`, `Video Ad`, `Carousel Ad`, `Document Ad`), CTA `cta` (often null), the
  company `advertiser` and who paid `paidForBy`.
- The list has no dates, so a LinkedIn ad's run is the span between the first and last runs that
  saw it.

## TikTok

**List its ads:** `GET /v1/scrape/tiktok-ad-library/search` (MCP tool `tiktok_ad_library_search`)
with `query` (the brand name) and `region` (`all`, or a country code such as `DE` or `GB`). The
library holds ads shown in the last 30 days in the 27 EU countries, Iceland, Liechtenstein,
Norway, Switzerland, the UK, Brazil and Turkey. It doesn't cover the US.

- Ads: `data.ads`, 12 a page. `data.total` is an approximate total. For the next page, send
  `data.cursor` as `cursor` with the same `query` and `region` while `data.has_more` is true.
- A keyword search can return other advertisers that mention the brand, so keep only the ads
  whose `name` is the advertiser.
- Each ad: ID `id`, link `url`, advertiser `name`, text `title`, first and last shown
  `first_shown_date` and `last_shown_date` (milliseconds), audience size `estimated_audience` (a
  range such as `0-1K`), video `videos[].video_url`.
- One ad in full: `GET /v1/scrape/tiktok-ad-library/ad` (MCP tool `tiktok_ad_library_ad`) with
  its `id` as `ad_id`.

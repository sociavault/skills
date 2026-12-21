# Ad details

What each library's detail endpoint adds to the ad lists in the `ad-library-monitor` skill's
`references/libraries.md`. Every endpoint is a `GET` to `https://api.sociavault.com` with the
key in `X-API-Key`, and the fields are under `data` in the answer. Each request costs 1 credit,
so fetch details only where the list lacks what you need.

## Meta

`GET /v1/scrape/facebook-ad-library/ad-details` (MCP tool `facebook_ad_library_ad_details`) with
`id` (the ad's `ad_archive_id`) and `trim=true`.

- Dates and status: `data.startDate`, `data.endDate`, `data.isActive`.
- The creative is under `data.snapshot`: text `body`, headline `title`, CTA `cta_text`,
  destination `link_url`, the line under the headline `link_description`, format
  `display_format`.
- An ad with several versions lists each in `data.snapshot.cards`, with its own `title`, `body`,
  `cta_text` and `link_url`. Versions often share the text and differ only in the picture or
  video, so check before counting them as different messages.
- Transcript of a video ad: `GET /v1/scrape/facebook-ad-library/ad/transcript` (MCP tool
  `facebook_ad_library_ad_transcript`) with `id`. The text is in `data.transcript`, and the
  request costs nothing when there isn't one.

## Google

`GET /v1/scrape/google-ad-library/ad-details` (MCP tool `google_ad_library_ad_details`) with
`url`, the ad's `adUrl` from the list.

- Text: `data.variations`, one entry per version. Text ads fill `headline` and `description`.
  Image ads leave those empty and put the words read off the image in `allText`, which can
  contain misreadings.
- Destination: `data.variations[].destinationUrl`, often empty.
- Countries shown: `data.regionStats[].regionCode`. Impression counts there and in
  `data.overallImpressions` are usually empty.
- Dates: `data.firstShown` and `data.lastShown`.

## LinkedIn

The search list already carries each ad's text, headline, format and CTA, so most teardowns don't
need LinkedIn's detail endpoint.

## TikTok

`GET /v1/scrape/tiktok-ad-library/ad` (MCP tool `tiktok_ad_library_ad`) with the ad's `id` as
`ad_id`.

- Landing page `data.landing_page`, countries `data.country_code` (a list), text
  `data.ad_title` (often empty), advertiser `data.brand_name`, audience range
  `data.estimated_audience`.
- `like`, `comment`, `share`, `ctr` and `cost` come back empty for ads from the public library.
  Don't read the empty values as zero.

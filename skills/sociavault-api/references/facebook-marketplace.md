# Facebook Marketplace

Generated from SociaVault's API docs (https://docs.sociavault.com). Every request is a GET to `https://api.sociavault.com` with the key in the `X-API-Key` header. 3 endpoints.

## Location Search

`GET /v1/scrape/facebook-marketplace/location-search` (MCP tool `facebook_marketplace_location_search`)

Look up cities and regions on Facebook Marketplace and get the coordinates you'll need to call the Marketplace Search endpoint.

Parameters:
- `query` (required): Location search query

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.locations[0].name`: Full location display name (e.g. `"London, United Kingdom"`)
- `data.locations[0].city`: City name
- `data.locations[0].latitude` / `longitude`: Coordinates: pass these as `lat` / `lng` to the Marketplace Search endpoint
- `data.locations[0].page_id`: Facebook page ID for the location
- `data.locations[0].subtitle`: Human-readable description with check-in count
- `data.locations[0].postal_code`: Postal / ZIP code for the location

## Search

`GET /v1/scrape/facebook-marketplace/search` (MCP tool `facebook_marketplace_search`)

Pull Facebook Marketplace listings around any coordinate, with filters for price range, condition, delivery method, listing date, and availability. Use the Location Search endpoint first to grab the lat/lng for the city or region you want to search.

Parameters:
- `query` (required): Search keyword
- `lat` (required): Latitude for the search location
- `lng` (required): Longitude for the search location
- `radius_km`: Search radius in kilometers
- `min_price`: Minimum listing price
- `max_price`: Maximum listing price
- `count`: Number of listings to return
- `sort_by` (one of `suggested`, `distance_ascend`, `creation_time_descend`, `price_ascend`, `price_descend`): Sort order
- `delivery_method` (one of `all`, `local_pickup`, `shipping`): Delivery filter
- `condition` (one of `new`, `used_like_new`, `used_good`, `used_fair`): Condition filter
- `date_listed` (one of `all`, `1`, `7`, `30`, `last_24_hours`, `last_7_days`, `last_30_days`): Date listed filter
- `availability` (one of `available`, `sold`, `all`): Availability filter
- `cursor`: Opaque pagination cursor returned from the previous response. Pass it back as-is.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.listings[0].id`: Marketplace listing identifier
- `data.listings[0].url`: Direct link to the listing on Facebook
- `data.listings[0].title`: Listing title
- `data.listings[0].price.amount`: Numeric price value
- `data.listings[0].price.formatted_amount`: Display price string (e.g. `"£50"`)
- `data.listings[0].strikethrough_price`: Original price before discount, or `null`
- `data.listings[0].location.city` / `display_name`: Listing location
- `data.listings[0].primary_photo.url`: Primary listing image URL
- `data.listings[0].is_sold`: Whether the item has been sold
- `data.listings[0].delivery_types`: Available delivery methods (e.g. `IN_PERSON`)
- `data.cursor`: Opaque token: pass back as `cursor` to get the next page
- `data.has_next_page`: Whether more results are available

## Item

`GET /v1/scrape/facebook-marketplace/item` (MCP tool `facebook_marketplace_item`)

Fetch full details for a single Facebook Marketplace listing by its ID or URL.

Parameters:
- `id`: Facebook Marketplace item id (use id or url)
- `url`: Facebook Marketplace item URL (use id or url)

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `data.id`: Marketplace listing identifier
- `data.url` / `share_uri`: Direct link to the listing on Facebook
- `data.title`: Listing title
- `data.description`: Full listing description text
- `data.creation_time`: ISO 8601 timestamp of when the listing was posted
- `data.location_text`: Human-readable location (e.g. `"London, United Kingdom"`)
- `data.location.latitude` / `longitude`: Precise coordinates of the listing
- `data.price.amount`: Numeric price value
- `data.price.formatted_amount_zeros_stripped`: Display price string (e.g. `"£5"`)
- `data.price.currency`: ISO currency code (e.g. `"GBP"`)
- `data.strikethrough_price`: Original price before discount, or `null`
- `data.attributes[0].attribute_name` / `value` / `label`: Item attributes such as condition
- `data.photos[0].url` / `width` / `height`: Listing photos array
- `data.is_sold` / `is_live` / `is_pending`: Listing status flags
- `data.delivery_types`: Available delivery methods (e.g. `IN_PERSON`)
- `data.seller`: Seller profile info, or `null` if not available

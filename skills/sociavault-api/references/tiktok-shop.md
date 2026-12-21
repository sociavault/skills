# TikTok Shop

Generated from SociaVault's API docs (https://docs.sociavault.com). Every request is a GET to `https://api.sociavault.com` with the key in the `X-API-Key` header. 4 endpoints.

## Shop Products

`GET /v1/scrape/tiktok-shop/products` (MCP tool `tiktok_shop_products`)

Get all products listed in a TikTok Shop. Use the cursor from each response to paginate through results.

Note:** Non-US shop catalog coverage depends on TikTok exposing that shop in the selected region.

Parameters:
- `url` (required): The TikTok Shop store URL.
- `cursor`: Cursor parameter from the previous response to retrieve the next page of products. Omit for the first page.
- `region` (one of `US`, `GB`, `DE`, `FR`, `IT`, `ID`, `MY`, `MX`, `PH`, `SG`, `ES`, `TH`, `VN`, `BR`, `JP`, `IE`): Region to get shop products from. Defaults to US if not provided.

Credits: 1 credit per request.

Fields in the docs' example answer: `data.has_more`, `data.cursor`, `data.shopInfo.seller_id`, `data.shopInfo.sold_count`, `data.shopInfo.on_sell_product_count`, `data.shopInfo.review_count`, `data.shopInfo.global_seller_id`, `data.shopInfo.global_sold_count`, `data.shopInfo.followers_count`, `data.shopInfo.video_count`, `data.products.0.product_id`, `data.products.0.title`, `data.products.1.product_id`, `data.products.1.title`, `data.products.2.product_id`, `data.products.2.title`, `data.products.0.image.height`, `data.products.0.image.width`, `data.products.0.image.uri`, `data.products.0.product_price_info.sku_id`, `data.products.0.product_price_info.symbol_position`, `data.products.0.product_price_info.show_currency_space`, `data.products.0.product_price_info.currency_show_mode`.

## Product Details

`GET /v1/scrape/tiktok-shop/product-details` (MCP tool `tiktok_shop_product_details`)

Get detailed information about a specific TikTok Shop product, including current stock levels, related TikTok videos promoting the product, and additional metadata. This endpoint currently supports US TikTok Shop products only.

Parameters:
- `url` (required): The URL of the product to get details for.
- `get_related_videos`: Whether to get related videos for the product. These are affiliate videos promoting the product. *This will take a little longer to process.*
- `region`: Region the proxy will be set to so you can access products from that country. Use 2 letter country codes like US, GB, FR, etc

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `product_id`: Unique product identifier
- `status`: Product availability status
- `seller.seller_id`: Unique seller/shop identifier
- `seller.name`: Shop/seller display name
- `seller.avatar`: Seller profile image URLs
- `seller.product_count`: Total products listed by seller
- `seller.rating`: Overall seller star rating
- `seller.seller_location`: Seller's country/region
- `seller.seller_detail_infos[]`: Detailed seller metrics (items count, total sales, response rate, delivery rate, review count, followers count) with both formatted display text and raw numeric values
- `seller.shop_performance.shop_performance_value`: Shop performance percentile score
- `seller.shop_performance.detailed_metrics[]`: Breakdown of shop performance metrics (delivery speed, customer service, etc.)
- `seller.seller_user_info`: Seller's linked TikTok account info (uid, nickname, follower_count, aweme_count, following_count)
- `product_base.title`: Full product listing title
- `product_base.images[]`: Array of product images with CDN URLs and thumbnail variants
- `product_base.specifications`: Product attributes (brand, region of origin, manufacturer, ingredients, etc.)
- `product_base.sold_count`: Total units sold (raw number)
- `product_base.price.original_price`: MSRP/list price (formatted string)
- `product_base.price.real_price`: Current sale price (formatted string)
- `product_base.price.discount`: Discount percentage
- `product_base.price.min_sku_price`: Lowest SKU price (decimal string)
- `product_base.price.currency`: Price currency code (e.g., USD)
- `product_base.category_name`: Product category
- `product_base.category_id`: Product category identifier
- `product_base.combined_sales_volume`: Formatted sales volume text (e.g., "830.4K sold")
- `product_base.voucher_reminder`: Active coupon/voucher info with deduction text
- `product_base.desc_detailv3`: Rich product description with text blocks and images
- `sale_props[]`: Sale property options (e.g., size, color, specification) with available values
- `skus[]`: Individual SKU variants with sku_id, sale properties, stock quantity, purchase_limit, pricing (real_price, original_price, discount), and availability status
- `logistic`: Shipping details: delivery option, estimated lead time, shipping fee, free_shipping flag, delivery min/max days, ship_from location
- `product_detail_review.product_rating`: Average product star rating
- `product_detail_review.review_count`: Total number of product reviews
- `product_detail_review.review_items[]`: Sample reviews with review_id, rating, display_text, images, media, reviewer info (name, avatar), sku_specification, review_timestamp, and review_source
- `shop_review_entry.review_count`: Total shop-wide review count
- `shop_review_entry.review_filters[]`: Review filter options with counts (by star rating, media-included, etc.)
- `share_info`: Product sharing deep link and cover image
- `shipping.logistics[]`: All available shipping methods with fees, delivery windows, and tracking metadata
- `button_area`: Purchase button configurations for various states (default, sold out, gift, etc.)

## Shop Search

`GET /v1/scrape/tiktok-shop/search` (MCP tool `tiktok_shop_search`)

Search TikTok Shop for products by keyword. Returns 30 products per page: use the page parameter to navigate through results.

Parameters:
- `query` (required): Term you want to search for
- `page`: Page number to retrieve
- `region` (one of `US`, `GB`, `DE`, `FR`, `IT`, `ID`, `MY`, `MX`, `PH`, `SG`, `ES`, `TH`, `VN`, `BR`, `JP`, `IE`): Region to search shop products in. Available options: US, GB, DE, FR, IT, ID, MY, MX, PH, SG, ES, TH, VN, BR, JP, IE

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `query`: The search term used
- `total_products`: Total number of products returned
- `products[]`: Array of matching products:
  - `product_id`: Unique product identifier
  - `title`: Product listing title
  - `image`: Product thumbnail with CDN URLs
  - `product_price_info.currency_name`: Price currency (e.g., USD)
  - `product_price_info.currency_symbol`: Currency symbol (e.g., $)
  - `product_price_info.sale_price_decimal`: Current sale price
  - `product_price_info.sale_price_format`: Formatted sale price string
  - `rate_info`: Product rating info (if available)
  - `sold_info.sold_count`: Total units sold
  - `seller_info.seller_id`: Seller/shop unique identifier
  - `seller_info.shop_name`: Shop display name
  - `seller_info.shop_logo`: Shop logo image (if available)
  - `seo_url.canonical_url`: Product page canonical URL
  - `seo_url.slug`: URL-friendly product slug

## Product Reviews

`GET /v1/scrape/tiktok-shop/product-reviews` (MCP tool `tiktok_shop_product_reviews`)

Get a product's reviews (100 reviews per page).

Parameters:
- `url`: The URL of the product (required if product_id is not provided)
- `product_id`: The ID of the product (required if url is not provided)
- `page`: The page number of the reviews

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `has_more`: Whether additional review pages are available
- `total_reviews`: Total number of reviews for the product
- `product_reviews[]`: Array of individual reviews:
  - `review_id`: Unique review identifier
  - `product_id`: Associated product identifier
  - `sku_id`: SKU variant that was reviewed
  - `reviewer_id`: Reviewer's user identifier
  - `review_rating`: Star rating (1-5)
  - `review_time`: Review timestamp (milliseconds)
  - `is_verified_purchase`: Whether the reviewer purchased on TikTok Shop
  - `is_incentivized_review`: Whether the review was incentivized
  - `product_name`: Full product name at time of review
  - `reviewer_name`: Display name of the reviewer
  - `reviewer_avatar_url`: Reviewer's profile image URL
  - `review_text`: Full review text content
  - `display_image_url`: Primary review image thumbnail
  - `review_images[]`: Array of all review image URLs
  - `sku_specification`: SKU variant name reviewed (e.g., "Default")
  - `review_country`: Country code of the reviewer
- `review_ratings`: Aggregated rating summary:
  - `review_count`: Total review count
  - `overall_score`: Average star rating
  - `rating_result`: Breakdown by star level (1-5) with counts

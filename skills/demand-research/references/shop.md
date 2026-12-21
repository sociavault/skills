# TikTok Shop

Competing products and what their buyers say. Every endpoint is a `GET` to
`https://api.sociavault.com` with the key in `X-API-Key`, and the fields are under `data`. Each
request costs 1 credit.

## Find the products

`GET /v1/scrape/tiktok-shop/search` (MCP tool `tiktok_shop_search`) with `query` and `region`
(`US`, `GB`, `DE`, `FR` and other shop countries).

- Products: `data.products`, each with `product_id`, `title`, link `seo_url.canonical_url`, price
  `product_price_info.sale_price_format`, rating `rate_info.score` and its review count
  `rate_info.review_count` (`rate_info` is null for unrated products), and units sold
  `sold_info.sold_count`. The total found is in `data.total_products`.
- For the next page, send `page` (2, 3 and so on).
- Pick the 3 to 5 products with the most reviews or units sold: they're what buyers actually
  choose.

## Read the reviews

`GET /v1/scrape/tiktok-shop/product-reviews` (MCP tool `tiktok_shop_product_reviews`) with
`product_id` (or the product's `url`) and `page`.

- Reviews: `data.product_reviews`, each with `review_rating` (1 to 5), `review_text`, date
  `review_time` (milliseconds), the variant bought `sku_specification`, `review_country`,
  `is_verified_purchase` and `is_incentivized_review`.
- The total is in `data.total_reviews`. For the next page, send `page` while `data.has_more` is
  true.
- Set aside reviews with `is_incentivized_review` true, and prefer verified purchases.
- A product with no reviews comes back with an empty list and `data.total_reviews` of 0, so pick
  rated products.

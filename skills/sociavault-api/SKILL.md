---
name: sociavault-api
description: Fetches public social media data through the SociaVault API, which covers profiles, posts, videos, comments, transcripts, followers, search, ad libraries and shops on 25+ platforms, including TikTok, Instagram, YouTube, X, Facebook, LinkedIn, Reddit, Threads, Pinterest and Snapchat. Use when a task needs live public data from one of these platforms and a SociaVault API key (SOCIAVAULT_API_KEY) or the SociaVault MCP server is available. It picks the right endpoint and its parameters, pages through long lists, keeps track of credits and reads errors. Don't use it for private or logged-in data, for posting, liking or messaging, or for sites the API doesn't cover.
license: MIT
metadata:
  author: SociaVault
  version: "1.0.0"
---

# SociaVault API

One API for public data from 25+ platforms. Every request is a `GET` to `https://api.sociavault.com`
with the API key in the `X-API-Key` header, and every answer is JSON.

## 1. Choose how to call it

- If the SociaVault MCP server's tools are available (names like `tiktok_profile` or
  `twitter_comments`), use them. They call the same endpoints with the same parameters, and the key
  is already set up. Each endpoint's tool is named in its reference file.
- Otherwise call the HTTP API with the key in the `SOCIAVAULT_API_KEY` environment variable. Check
  that it's set without printing it:

  ```bash
  test -n "$SOCIAVAULT_API_KEY" && echo "key is set" || echo "no key"
  ```

  If there's no key, ask the user to sign up at https://sociavault.com/signup (new accounts get 50
  free credits), copy the key from their dashboard and make `SOCIAVAULT_API_KEY` available to the
  agent: export it in
  the terminal before starting the agent, or add it to the agent's environment settings. A key set
  only in a shell profile may not reach the agent's shell. Never ask for the key in the chat, never
  print it, don't search files such as `.env` for it, and never write it into files.

## 2. Find the endpoint

1. Open the reference file for the platform in the table below. Read only the file you need: each
   one lists every endpoint for that platform, its parameters, its credit cost, how it pages and
   the main fields of its answer.
2. Pick the endpoint whose description matches the task. When two could work, prefer the one that
   returns the data directly over one that needs a second call.
3. Fill the required parameters in the form the reference asks for: a handle without the `@`, a
   full link, or an ID. When the user gives a link and the endpoint wants an ID or a handle, take
   it from the link as the parameter's description explains.
4. Add `trim=true` when the endpoint has a `trim` parameter and the task doesn't need the raw
   answer. It returns a smaller answer that is easier to read.

<!-- platforms:start -->
| Platform | Reference | Endpoints |
|---|---|---|
| Amazon | [references/amazon.md](references/amazon.md) | 1 |
| Apple Music | [references/apple-music.md](references/apple-music.md) | 4 |
| Bluesky | [references/bluesky.md](references/bluesky.md) | 3 |
| Cosmos | [references/cosmos.md](references/cosmos.md) | 7 |
| Facebook | [references/facebook.md](references/facebook.md) | 8 |
| Facebook Ad Library | [references/facebook-ad-library.md](references/facebook-ad-library.md) | 5 |
| Facebook Marketplace | [references/facebook-marketplace.md](references/facebook-marketplace.md) | 3 |
| GitHub | [references/github.md](references/github.md) | 10 |
| Google Search | [references/google.md](references/google.md) | 1 |
| Google Ad Library | [references/google-ad-library.md](references/google-ad-library.md) | 3 |
| Instagram | [references/instagram.md](references/instagram.md) | 14 |
| Kick | [references/kick.md](references/kick.md) | 5 |
| Kwai | [references/kwai.md](references/kwai.md) | 3 |
| Link in bio (Linktree, Komi, Pillar, Linkbio, Linkme) | [references/link-in-bio.md](references/link-in-bio.md) | 5 |
| LinkedIn | [references/linkedin.md](references/linkedin.md) | 5 |
| LinkedIn Ad Library | [references/linkedin-ad-library.md](references/linkedin-ad-library.md) | 2 |
| Pinterest | [references/pinterest.md](references/pinterest.md) | 4 |
| Reddit | [references/reddit.md](references/reddit.md) | 6 |
| Snapchat | [references/snapchat.md](references/snapchat.md) | 3 |
| SoundCloud | [references/soundcloud.md](references/soundcloud.md) | 3 |
| Spotify | [references/spotify.md](references/spotify.md) | 8 |
| Telegram | [references/telegram.md](references/telegram.md) | 3 |
| Threads | [references/threads.md](references/threads.md) | 5 |
| TikTok | [references/tiktok.md](references/tiktok.md) | 19 |
| TikTok Ad Library | [references/tiktok-ad-library.md](references/tiktok-ad-library.md) | 2 |
| TikTok Shop | [references/tiktok-shop.md](references/tiktok-shop.md) | 4 |
| Truth Social | [references/truthsocial.md](references/truthsocial.md) | 3 |
| Twitch | [references/twitch.md](references/twitch.md) | 4 |
| X (Twitter) | [references/twitter.md](references/twitter.md) | 13 |
| YouTube | [references/youtube.md](references/youtube.md) | 13 |
<!-- platforms:end -->

Account balance: `GET /v1/credits` costs nothing and answers at the top level, without `data`:
`{"credits": 1234, "subscriptionStatus": "free", "subscriptionId": null}`. `subscriptionStatus` is
`free` until a credit pack is bought, which isn't an error.

## 3. Make the request

```bash
curl -sS -G "https://api.sociavault.com/v1/scrape/tiktok/profile" \
  -H "X-API-Key: $SOCIAVAULT_API_KEY" \
  --data-urlencode "handle=mrbeast"
```

- Send every parameter with `--data-urlencode`, so links and cursors arrive intact.
- The key goes in `X-API-Key`. Sending it as `Authorization: Bearer` returns 401.
- A successful answer looks like `{"success": true, "data": {...}, "credits_used": 1, "endpoint":
  "tiktok/profile"}`. The platform's data is under `data`. Some field notes in the references
  start below `data` (like `aweme_list[0].aweme_id`); in the answer they're under `data`.
- A 200 can still mean there's nothing to show, such as an account that doesn't exist, so check
  `data` for a message before using it.
- Some lists come back as objects with numbered keys (`{"0": {...}, "1": {...}}`) instead of
  arrays. Read both forms as lists, in the order of the numbers.
- The API has no rate limits, so independent requests (different accounts, different posts) can
  run in parallel. Pages of one list can't, because each page needs the previous page's cursor.

## 4. Page through long lists

- An endpoint that pages has a parameter such as `cursor`, `max_cursor`, `page`, `offset` or a
  continuation token. Its description in the reference says which field of the previous answer to
  send back, for example `data.cursor.bottom` as `cursor` for X replies. Send that value exactly
  as it came.
- Decide how many pages you'll fetch at most before you start, so a loop can't run on.
- Make the first request without the paging parameter, then repeat with the value from each new
  answer.
- Stop when there's no next value, when `has_more` (or a field like it) is false or 0, when a page
  comes back empty or repeats the last one, or when you have as many results as the user asked
  for.

## 5. Watch the credits

- Most endpoints cost 1 credit per request, and each page of a list is a request. The reference
  names the exceptions, such as TikTok audience demographics (26 credits) and TikTok transcripts
  with the AI fallback (10 credits).
- `credits_used` in each answer says what that request cost. Errors (4xx and 5xx) cost nothing.
- Before a job that needs more than 25 requests, say how many credits it will use and ask the user
  to confirm. Check the balance first with `GET /v1/credits` when a job is large.

## 6. Handle errors

When a request fails, read [references/errors.md](references/errors.md). In short:

| Status | Meaning | What to do |
|---|---|---|
| 400 | A parameter is missing or wrong | Read `error` and fix the parameter |
| 401 | The key is missing or wasn't accepted | Check `SOCIAVAULT_API_KEY` and the `X-API-Key` header |
| 402 | Not enough credits | Check `GET /v1/credits`, then tell the user |
| 403, 404 | The content doesn't exist or isn't public | Tell the user; don't retry |
| 429, 500, 502, 504 | The platform or the service didn't answer in time | Wait a few seconds and retry, at most twice |

## Rules

- Public data only: what anyone can see without logging in. Private accounts, stories behind a
  login and messages aren't available. Say so instead of trying other endpoints to get them.
- Report what the answer contains. Don't fill gaps with guesses, and say when a field is null.
- Counts change by the minute, so give the time you fetched them.
- Full documentation, with every response field: https://docs.sociavault.com

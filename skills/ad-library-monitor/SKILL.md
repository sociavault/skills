---
name: ad-library-monitor
description: Watches an advertiser's public ads in the Meta (Facebook and Instagram), Google, LinkedIn and TikTok ad libraries through the SociaVault API. The first run saves a baseline of every live ad. Each later run reports what changed since then, such as new ads, stopped ads, rewritten copy, new offers, CTAs or landing pages, and the ads still running after 30 days, with a link to each ad. Use when someone wants to track a competitor's ads, get a weekly ad report, see what an advertiser is testing, or spot their long-running ads. Don't use it to estimate ad spend, targeting or results, which public libraries don't show.
license: MIT
metadata:
  author: SociaVault
  version: "1.0.0"
---

# Ad Library Monitor

An ad that's still running after a month is usually one the advertiser is happy with. A new
batch of ads with the same offer is usually a test. Neither shows up in a single look at an ad
library. This skill saves what an advertiser is running today, compares the next run against it,
and reports only what changed.

## 1. Get the data

- If the SociaVault MCP server's tools are available, use them. The tool for each endpoint is
  named in [references/libraries.md](references/libraries.md).
- Otherwise call the HTTP API: a `GET` to `https://api.sociavault.com` with the key from the
  `SOCIAVAULT_API_KEY` environment variable in the `X-API-Key` header. Never print the key, ask
  for it in the chat or write it to a file. If it isn't set, ask the user to sign up at
  https://sociavault.com/signup and make the key available to the agent.
- If the `sociavault-api` skill is installed, follow its rules for errors, retries and credits.
- A successful answer looks like `{"success": true, "data": {...}, "credits_used": 1}`, with the
  fields under `data`. Lists can come back as objects with numbered keys: read them in key order.
  A failed request has an error status and a body like `{"error": "..."}`, and costs nothing.

## 2. Settle what to watch

- **The advertiser.** Find its ID in each library first, as the reference says: Meta's page ID,
  Google's advertiser ID or domain, the company name on LinkedIn, and the brand name on TikTok.
  When a search returns several matches, pick the official one (the most followers, the right
  domain) and confirm it with the user if there's any doubt.
- **Libraries.** All four by default. TikTok's library only covers ads shown in the last 30 days
  in Europe, the UK, Brazil and Turkey, not the US, so say so when it comes back empty.
- **Settings.** The country or region, and which ads count: only running ads on Meta, and on
  Google and LinkedIn the ads shown in the last 30 days. Write the settings down. Every later
  run must use the same ones, or the comparison means nothing.
- **Budget.** Most advertisers fit in 1 to 5 requests per library. Big ones run hundreds of ads,
  so set a page limit per library, keep it the same on every run, and say what it leaves out.
  Ask before a run over 25 requests.

## 3. Collect the ads

Open [references/libraries.md](references/libraries.md) and follow each library's section. For
every ad, keep:

- its **library** and **ID**, which is the key for comparing runs,
- its **link** in the library,
- its **dates**: when it started or was first shown, when it was last shown, and whether it's
  running,
- its **format** (image, video, carousel, text, document, several versions),
- its **text**: the body, headline or title, as written,
- its **CTA** and its **destination** (the landing page, app store or domain),
- where it runs (Facebook, Instagram, Messenger, Threads), when the library says.

Don't store image or video links for comparison. Meta's are signed and change on every request,
so the same ad would look changed every week. Keep one link per ad to look at it, not to compare.

## 4. Save or compare

**First run:** save the baseline as a JSON file in the user's project, at
`ad-monitor/<advertiser>.json`, with the settings, the time of the run (UTC) and every ad's
fields from step 3. If you can't write files, give the user the JSON to keep. Then report a
snapshot (step 5).

**Later runs:** load the file, collect again with the same settings and compare by library and
ID:

- **New:** an ID that wasn't in the baseline.
- **Stopped:** an ID that was running and now shows as stopped, or is no longer listed. Say which
  of the two: an ad that's merely missing from a capped list may still be running.
- **Changed:** the same ID with different text, CTA, destination, format or number of versions.
  Compare text after collapsing spaces, so a stray line break isn't a change.
- **Long-running:** running for 30 days or more as of this run. A long run is a sign the ad
  works, not proof.
- **Unchanged:** everything else, counted but not listed.

Then update the file: add the new ads, mark the stopped ones with the date, and keep the history
of changed fields with the date of each change. Never delete an ad from the file.

For a new video ad on Meta, offer to fetch its transcript (1 credit, free when there isn't one).

## 5. Write the report

```markdown
# Ad monitor: <advertiser>, <date, UTC>

Libraries: <list>. Settings: <country or region, which ads, page limits>.
Compared with the run on <date>. (On the first run: "First run, baseline saved.")

## Summary
| Library | Running | New | Stopped | Changed | Running 30+ days |
|---|---:|---:|---:|---:|---:|

## What changed
| Library | Ad | Change | What, exactly |
|---|---|---|---|
| Meta | [1486641350079979](link) | New | Video ad, "Learn a Language Without Ads", Install now, App Store |

## Still running after 30 days
The longest-running ads, with their start dates, text and destination.

## What they're testing
Themes that two or more new or changed ads share: the offer, the promise, the proof, the format,
the CTA or the landing page. Link the ads behind each one.

## Caveats
```

On the first run, swap "What changed" for a snapshot: the count of running ads by library and
format, the main offers and CTAs, the landing pages and the longest-running ads.

To make the report weekly, rerun the skill with the same settings each week. If the agent can
schedule tasks, offer to set that up.

## 6. Say what ad libraries can't show

Mention the ones that apply:

- Spend, targeting, clicks and sales aren't public. Meta shows spend and reach only for political
  and issue ads, and TikTok's audience size is a wide range.
- Libraries differ: Meta and TikTok show when an ad started, Google shows when it was first and
  last shown, and LinkedIn's list shows no dates, so its run times come from your own runs.
- Google extracts ad text from images, so a word can be misread.
- TikTok's library covers ads shown in the last 30 days in Europe, the UK, Brazil and Turkey. US
  ads aren't in it.
- A long-running ad may run because nobody turned it off.

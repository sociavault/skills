---
name: ad-teardown
description: Tears down an advertiser's live ads from the Meta (Facebook and Instagram), Google, LinkedIn and TikTok ad libraries through the SociaVault API. It covers the angles, hooks, offers, proof, CTAs, formats and landing pages, which of them the advertiser keeps running longest, what it's testing now and the tests worth running in reply, with a link to every ad. Use when someone wants a competitor ad analysis, an ad swipe file, to know what a brand's ads say, or ad test ideas drawn from rival ads, for one advertiser or a few side by side. Don't use it to estimate spend or results, which ad libraries don't show, or to track changes week to week (use ad-library-monitor).
license: MIT
metadata:
  author: SociaVault
  version: "1.0.0"
---

# Ad Teardown

An advertiser's live ads are its current best guesses, in public. The ones it has kept running
for months are probably working. A fresh batch with the same offer is a test. This skill reads
them across four ad libraries and turns them into a teardown: what they say, who they're aimed
at, what they offer and what to test in reply.

It lists ads with the `ad-library-monitor` skill's reference, so install the full set of skills
(`npx skills add sociavault/skills`) to have it.

## 1. Get the data

- If the SociaVault MCP server's tools are available, use them. The tool for each endpoint is
  named in the references.
- Otherwise call the HTTP API: a `GET` to `https://api.sociavault.com` with the key from the
  `SOCIAVAULT_API_KEY` environment variable in the `X-API-Key` header. Never print the key, ask
  for it in the chat or write it to a file. If it isn't set, ask the user to sign up at
  https://sociavault.com/signup and make the key available to the agent.
- If the `sociavault-api` skill is installed, follow its rules for errors, retries and credits.
- A successful answer looks like `{"success": true, "data": {...}, "credits_used": 1}`, with the
  fields under `data`. Lists can come back as objects with numbered keys: read them in key order.
  A failed request has an error status and a body like `{"error": "..."}`, and costs nothing.

## 2. Settle the scope

- **Advertisers.** One, or up to four to compare. Find each one's ID in each library as the
  `ad-library-monitor` reference says, and confirm the match with the user when there's doubt.
- **Libraries.** All four by default. TikTok's library has only ads shown in the last 30 days in
  Europe, the UK, Brazil and Turkey, not the US.
- **Which ads.** Running ads: active ones on Meta, and on Google and LinkedIn the ads shown in the
  last 30 days. Add a country if the user cares about one market.
- **Budget.** The ad lists, details for up to 15 creatives whose list entry lacks the text, and
  transcripts for up to 5 video ads. Say the cost and ask first if that comes to more than 25
  requests.

## 3. Collect the ads

1. List each advertiser's ads with the `ad-library-monitor` skill's `references/libraries.md`,
   keeping the fields it names: ID, link, dates, format, text, CTA, destination and placements.
2. **Group copies into creatives.** Ads with the same text and destination are one creative run
   many times, for different placements, countries or versions. Count the copies: a creative with
   many is one the advertiser is spreading around.
3. **Fill in what the list lacks** with [references/details.md](references/details.md): the text
   of Google image ads, the versions of a Meta ad that mixes several, and the landing page of a
   TikTok ad.
4. **Transcripts.** For Meta video ads, fetch the transcript of the longest-running ones and the
   newest ones, 5 at most. The spoken words often carry the real hook.

## 4. Read each creative

For every creative, note:

- **Hook:** the first line of the text, or the first spoken line, word for word.
- **Angle:** the problem or wish it speaks to, in one line ("pass the English test for your
  visa", "learn without ads").
- **Offer:** free, a free trial, a discount, a guarantee, a bundle, or none.
- **Proof:** numbers, ratings, reviews, awards, known names or a demo.
- **CTA and destination:** the button, and where it goes (app store, landing page, sign-up form,
  lead form).
- **Format and placements:** image, video, carousel, text, document or several versions, and
  where it runs.
- **Audience hints:** the language, the countries and the platforms. Translate text in another
  language for the analysis, and quote the original with the translation after it.
- **Run:** the start date and the days running so far.

## 5. Find the patterns

- **Angles.** Group the creatives by angle. An angle needs at least 2 creatives behind it. For
  each, give the number of creatives, the longest run, the libraries it appears in and an example.
- **What's working.** Rank the angles by how long their creatives have run and how many copies
  they have. The longest-running creatives are the best public guess at the winners.
- **What they're testing.** Creatives started in the last 14 days that share an angle, offer or
  format are a test in progress.
- **Across libraries.** Say whether the same message runs everywhere or each platform gets its
  own, such as hiring or business messages on LinkedIn.
- **Gaps.** Angles, offers, proof and formats they don't use, and markets or platforms where
  they're absent.
- **Several advertisers.** Put their angles side by side and mark the ones only one advertiser
  uses.

## 6. Suggest tests

Write five tests for the user. Each one gets the idea, the evidence behind it (with ad links), the
format and platform, and what to measure. Write original copy for each test. Don't reuse the
advertiser's wording, which is theirs.

## 7. Write the report

```markdown
# Ad teardown: <advertiser>, <date, UTC>

Libraries: <list>. Ads: <N> running ads, <C> distinct creatives. Settings: <country, which ads>.

## Summary
The main positioning, the angle they lean on most, the longest-running creative and the
biggest gap.

## Ads by library
| Library | Running ads | Creatives | Main formats | Longest run |
|---|---:|---:|---|---:|

## Angles
| Angle | Creatives | Longest run | Libraries | Example |
|---|---:|---:|---|---|

## Hooks, word for word
- "exact hook" ([Meta, 84 days](link))

## Offers, proof and CTAs
| Offer | Proof | CTA | Destination | Example |
|---|---|---|---|---|

## What they're testing now

## Gaps

## Tests to run
1. **The idea.** Evidence, format and platform, what to measure.

## Caveats
```

Link every ad you mention, and give each hook its library and days running.

## 8. Say what the libraries can't show

Mention the ones that apply:

- Spend, targeting, clicks and sales aren't public, apart from Meta's spend and reach on
  political and issue ads.
- A long run suggests an ad works, but an ad can also run because nobody turned it off.
- Google reads the text off the ad's image, so a word can be misread.
- LinkedIn's list shows no dates, so its ads have no run length here.
- TikTok's library covers ads shown in the last 30 days in Europe, the UK, Brazil and Turkey.

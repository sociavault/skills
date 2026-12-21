---
name: influencer-shortlist
description: Builds a short, checkable list of creators for a campaign brief from public data through the SociaVault API. It turns the brief into searches on TikTok, YouTube and Threads, gathers candidates, then qualifies each one on fit (with posts and transcripts as evidence), the usual views per post, how that compares with accounts its size, reactions per view, posting pace, brand safety and a public way to get in touch, and exports the list as a table and CSV. Use when someone needs influencers, creators or UGC partners for a sponsorship, seeding, affiliate or ambassador campaign, or micro-creators in a niche. Don't use it to find private contact details or for private accounts.
license: MIT
metadata:
  author: SociaVault
  version: "1.0.0"
---

# Influencer Shortlist

A long list of handles with follower counts doesn't help anyone pick. A shortlist does when every
creator on it comes with the posts that prove the fit, numbers that are fair to small accounts
and a public way to reach them. This skill builds that list from a brief.

It uses other skills' references, so install the full set (`npx skills add sociavault/skills`):
`outlier-finder` for each creator's posts, `competitor-research` for profiles and the size
benchmarks, `transcript-to-brief` for transcripts and `creator-teardown` for link-in-bio pages.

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

## 2. Settle the brief

Ask only for what's missing and changes the search. Otherwise use the defaults and state them.

- **The brief:** what the creators should make or talk about, for whom.
- **Platforms:** TikTok by default, plus YouTube or Threads if the brief fits them.
- **Country and language:** the market the campaign targets.
- **Size:** a follower range if the user has one. Without one, don't filter on size: small
  accounts often do better for their size.
- **How many:** 10 creators by default, from up to 40 candidates.
- **Exclusions:** competitors' ambassadors, topics to avoid, must-haves.
- **Budget:** searches (10 to 15 requests), then about 4 to 6 requests per candidate you qualify.
  Qualifying 20 candidates comes to about 100 to 130 credits, so say the cost and ask first.

## 3. Search

1. **Plan 10 to 15 queries** before calling anything. Mix the category's plain words, the
   audience's problem in their words, phrases that sound like video openings ("what I eat in a
   day as a nurse") and format words ("review", "day in my life", "how I use").
2. **Run them** with [references/discovery.md](references/discovery.md): TikTok's video search
   and user search, YouTube search and Threads search. Video search is usually better, since it
   finds creators by what they post rather than what they call themselves.
3. **Gather candidates:** each video's author, with the query that found them and the matching
   video. Drop duplicates, brand accounts (unless the user wants them) and the user's excluded
   accounts. Keep the 40 that appear most often or with the most relevant videos.

## 4. Qualify each candidate

For each one, in parallel:

1. **Profile:** followers, bio, bio link and country hints, from the `competitor-research`
   skill's `references/profiles.md`.
2. **Recent posts:** the latest posts, until 15 are 7 to 180 days old, with the `outlier-finder`
   method. That gives the usual (median views), posts per week, outliers and reactions per view.
3. **For its size:** on TikTok and Instagram Reels, compare the usual with the benchmark for
   accounts its size (`competitor-research`'s `references/benchmarks.md`).
4. **Fit:** the share of recent posts on the brief's topic, and 1 to 3 transcripts of the most
   on-brief videos. Quote a line that shows the fit, word for word.
5. **Brand safety:** read the recent captions and transcripts for topics the brand would avoid,
   competitors' sponsorships (`#ad` with a rival brand) and anything the user excluded. Say what
   you found, with links. Offer to read comments with `comment-insights` for the finalists.
6. **Contact:** a public route only. That means an email in the bio, a business email the
   profile shows (the reference names the fields), or a link-in-bio page with an email or
   booking link (`creator-teardown`'s `references/link-in-bio.md`). Never guess an address or
   look for private ones.

## 5. Score and pick

Score each candidate from 1 to 5 on each of these, and say why in a few words:

- **Fit:** how much of their content is on the brief, with the evidence.
- **Reach:** the usual views per post.
- **For its size:** the usual against accounts its size.
- **Response:** reactions per view against the other candidates' median.
- **Consistency:** posts per week, and at least 8 posts in the window.
- **Safety:** no red flags in recent posts.
- **Contact:** a public route exists.

Rank by the total, but put fit first: a perfect fit with a smaller reach beats a big account
that's off-brief. Mark candidates with fewer than 8 recent posts as tentative.

## 6. Write the shortlist

```markdown
# Shortlist: <brief>

Built <date, UTC>. <Q> searches, <C> candidates, <Q2> qualified, <K> on the list.
Defaults used: <platforms, country, size, count>.

| # | Creator | Platform | Followers | Usual views | For its size | Fit | Total | Contact |
|---|---|---|---:|---:|---|---:|---:|---|

## Why each one
### 1. @handle
- Fit: "quote from a video" ([link](url)), <share> of recent posts on the brief
- Numbers: usual <views>, <posts> a week, best recent post <multiple>
- Safety: nothing found / what was found, with links
- Contact: <route>
- Outreach angle: one line tying their content to the brief

## Near misses
Candidates who just missed, and why.

## CSV
creator,platform,profile_url,followers,usual_views,for_its_size,posts_per_week,fit_score,total_score,contact_route,evidence_url
```

## 7. Say what the data can't show

- Audience demographics aren't public on most platforms. TikTok's audience-by-country report
  exists but costs 26 credits a creator, so offer it for finalists only.
- Bought followers or engagement can't be proven from public data. A usual far below accounts its
  size, or reactions per view far below the others', is a reason to look closer.
- Public counts change daily, so give the date.
- A public contact route isn't consent to be contacted, so follow the platform's and the law's
  rules on outreach.

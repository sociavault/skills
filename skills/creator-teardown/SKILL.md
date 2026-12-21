---
name: creator-teardown
description: Explains why one creator or brand account works and what's worth copying, from public data through the SociaVault API. It covers the account's positioning and promise, its content pillars and which ones beat its usual, its outlier posts, recurring formats and series, opening lines word for word, posting pace, how its views compare with accounts its size, and where its bio link sends people. Works on TikTok, Instagram, YouTube, X, Facebook, Threads and Bluesky. Use when someone asks why an account is growing, what a creator does well, for a swipe file from one account, or what to learn from a competitor. Don't use it to compare several accounts (use competitor-research) or for private accounts.
license: MIT
metadata:
  author: SociaVault
  version: "1.0.0"
---

# Creator Teardown

A profile summary says what an account posts. A teardown says why it works: what it promises,
which topics and formats carry it, how its best posts open and where its audience goes next.
This skill builds one from public data, with every claim tied to posts you can open.

It uses other skills' references, so install the full set (`npx skills add sociavault/skills`):
`outlier-finder` for the posts, `competitor-research` for the profile and the size benchmarks,
and `transcript-to-brief` for the spoken openings.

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

## 2. Collect

1. **The profile:** followers, bio, bio link and verified status, from the `competitor-research`
   skill's `references/profiles.md`.
2. **The posts:** the account's latest posts, until 30 are 7 to 180 days old, using the
   `outlier-finder` skill's `references/platforms.md`. Drop pinned posts, reposts and replies, but
   note what the account chose to pin: pinned posts show what it wants new visitors to see.
3. **The scores:** run the `outlier-finder` method on those posts: the usual (the median), each
   post's multiple and the 2x and 5x winners.
4. **The openings:** fetch transcripts for the top 5 video winners and 3 typical videos, with the
   `transcript-to-brief` skill's `references/transcripts.md`, 1 credit each.
5. **The bio link:** if it points to a link-in-bio page, read it with
   [references/link-in-bio.md](references/link-in-bio.md). It shows what the account sells or
   promotes.

That comes to about 10 to 15 requests. Comments on the winners cost more, so offer them rather
than fetching them by default (the `comment-insights` skill reads them).

## 3. Work out the teardown

- **Positioning.** Who the account serves, the promise it makes and its voice, from the bio, the
  pinned posts and what the posts say. Quote the bio.
- **Pillars.** Group the posts into 3 to 5 recurring topics. For each, give its share of posts and
  the median multiple of its posts. The pillar with the highest median multiple is the one the
  audience rewards. The one with the most posts is the one the account leans on. Say when those
  differ.
- **Formats and series.** Look for repeated structures: a recurring title or opening, a numbered
  series, the same setting or bit. A series needs at least 3 posts. Give each one's median
  multiple.
- **Openings.** Quote the first line, or the first spoken sentence, of each top winner, and name
  the device each uses (a question, a bold claim, the result first, a mistake, a list, a trend or
  a reply to a comment). Compare them with the typical posts' openings.
- **Reactions.** The winners' shares, saves and likes per 100 views against the typical posts', as
  `outlier-finder` describes.
- **Pace.** Posts per week, and whether the winners cluster around a posting rhythm or a time of
  year.
- **For its size.** On TikTok and Instagram Reels, compare the account's usual with the benchmark
  for accounts its size in the `competitor-research` skill's `references/benchmarks.md`.
- **The funnel.** Where the bio link sends people (a shop, a course, an app, a newsletter, other
  accounts), and whether the posts point there.

## 4. Separate what to copy from what not to

- **Worth copying:** mechanics that work for this account and could work elsewhere, such as an
  opening device, a series format or a pillar the audience rewards. Each one needs at least 2
  winners behind it.
- **Not worth copying:** what depends on this creator, such as their face, voice, fame, an inside
  joke or a big following. Also leave out their scripts and catchphrases, which are theirs.
- **Tests:** three to five tests for the user, each with the mechanic, the evidence and how the
  user would make it their own.

## 5. Write the report

```markdown
# Creator teardown: @handle on Platform

Built <date, UTC>. <N> posts, <E> of them 7 to 180 days old. Usual: <median> views. For its size:
<above, near or below accounts with similar followers, or no benchmark>.

## Positioning
- Who it serves:
- Promise:
- Voice:
- Bio: "exact bio"

## Pillars
| Pillar | Share of posts | Median multiple | Example |
|---|---:|---:|---|

## Formats and series
| Format | Posts | Median multiple | Example |
|---|---:|---:|---|

## Best posts
| Post | Views | Multiple | Opening | Why it likely worked |
|---|---:|---:|---|---|

## Openings, word for word

## The funnel

## Worth copying

## Not worth copying

## Tests to run

## Caveats
```

## 6. Say what the data can't show

- Public counts only: watch time, reach, follower growth and sales aren't public.
- "Why it likely worked" is a reading of the evidence, not proof.
- Boosted posts can look like winners. Flag a winner whose likes per view are under half the
  typical posts', as `outlier-finder` says.
- The account's following, history and personality carry part of its results, which a copy can't
  carry.

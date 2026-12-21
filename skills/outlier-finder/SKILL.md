---
name: outlier-finder
description: Finds the posts that beat an account's own usual performance on TikTok, Instagram, YouTube, X, Facebook, Threads, Bluesky, Telegram, Truth Social, Kwai and Twitch, using public data from the SociaVault API. Use when someone asks for an account's outliers, best or viral posts, top TikToks, Reels or Shorts, what's working for a creator or competitor, or a swipe file of winning hooks. It pulls the account's latest posts, takes the median of those 7 to 180 days old as the account's usual, scores every post as a multiple of it and explains what the winners have in common, with a link to each post. Don't use it for private accounts, for ranking different accounts by raw views, or to predict how an unpublished post will do.
license: MIT
metadata:
  author: SociaVault
  version: "1.0.0"
---

# Outlier Finder

An account's best post isn't the one with the most views. It's the one that beat the account's
usual by the widest margin. A 300,000-view video is a flop for an account that normally gets a
million, and a hit for one that normally gets 30,000. This skill finds those posts from public
data and works out what they share.

## 1. Get the data

- If the SociaVault MCP server's tools are available, use them. The tool for each endpoint is
  named in [references/platforms.md](references/platforms.md).
- Otherwise call the HTTP API: a `GET` to `https://api.sociavault.com` with the key from the
  `SOCIAVAULT_API_KEY` environment variable in the `X-API-Key` header. Never print the key, ask
  for it in the chat or write it to a file. If it isn't set, ask the user to sign up at
  https://sociavault.com/signup and make the key available to the agent.
- If the `sociavault-api` skill is installed, follow its rules for errors, retries and credits.
- Every answer looks like `{"success": true, "data": {...}, "credits_used": 1}`. The fields in
  the reference are under `data`. Some lists come back as objects with numbered keys
  (`{"0": {...}, "1": {...}}`): read them as lists, in the order of the numbers.

## 2. Settle what to check

You need the account and the platform. Ask only for what's missing.

- A link gives you both. A bare handle without a platform: ask which platform.
- Pick the format where the platform has more than one. Instagram: Reels, unless the user asks
  about photos or carousels. YouTube: long videos and Shorts are two separate checks. Facebook:
  reels, or posts. Twitch: past broadcasts, highlights or uploads.
- Use a window the user names ("the last three months"). Otherwise use the defaults below.
- LinkedIn isn't covered. Its public pages show only a few recent posts, without counts. Say so
  rather than trying other endpoints.

## 3. Fetch a fair sample

Open [references/platforms.md](references/platforms.md) and read only the section for the
platform. It gives the endpoint, its parameters, how it pages and every field you need.

- Ask for the account's latest posts, never a "popular" sort. A sample made of hits makes every
  hit look normal.
- Page until 20 posts are left after the drops below that are 7 to 180 days old, the list ends,
  or you reach the page limit in the reference. Each page costs 1 credit. Before a check that needs more than 25
  requests, say how many credits it will use and ask first.
- Keep only the account's own original posts. The reference says how to spot what to drop on
  each platform: pinned posts, reposts of other accounts and replies.
- Lists put pinned posts first, so sort by date yourself instead of trusting the order.
- If the account posts so often that the page limit runs out before you reach posts 7 days old,
  stop and tell the user. Offer to fetch more pages (say the cost) or to work with a shorter
  window, and say which you'd pick.

## 4. Find the usual and score every post

1. **Pick the metric.** Use views where the platform shows them. Where it doesn't (Threads,
   Bluesky, Truth Social, Instagram photos and carousels, Facebook posts), use engagement: likes
   plus comments plus reposts or shares, as the reference lists. Keep the raw counts as well.
2. **Set the window.** Posts 7 to 180 days old count toward the usual. Age is the time since
   the post went up, measured when you fetch: a post is 7 days old once 7 times 24 hours have
   passed. Newer posts are still collecting views, so list them on their own as "too early to
   call", with their multiple so far. Our TikTok and Instagram studies used the same window, and
   Reels 3 to 7 days old sat at 0.93 of the account's usual while older ones were level. The
   same cut on every platform keeps checks comparable.
3. **Take the median.** The account's usual is the median of the metric across those posts.
   With an even number of posts, it's the average of the middle two. Round it to a whole number.
   Don't use the average of all the posts: one hit drags it up. For the typical account in our
   Instagram study, the average Reel came out 1.7 times its median Reel.
4. **Score each post.** Its multiple is its metric divided by the usual, rounded to one decimal.
5. **Label it** on the rounded multiple. 2x or more is strong, 5x or more is a breakout and 10x or
   more is a hit. Under 0.5x is below par.
6. **Flag possible boosts.** Where the platform shows views, work out each post's likes per 100
   views. If a winner's rate is under half the median rate of the account's typical posts (see
   step 5), mark it "possibly boosted": views that far ahead of reactions can come from paid
   promotion, which public data doesn't show. Keep it in the table with the mark, and leave it
   out when you look for patterns.

Keep the labels in proportion. In our study of 3,937 TikTok videos from 209 creators (October
2026), about one video in 4 reached 2x the creator's usual, one in 9 reached 5x and one in 14
reached 10x. In 1,585 Reels from 112 Instagram accounts (December 2026), 22% reached 2x, 9%
reached 5x and 5% reached 10x. So a 2x post is good but common. The 5x posts are the ones worth
studying.

How sure to be:

- Fewer than 8 posts in the window: don't name outliers. Show the posts with their multiples,
  say the sample is too small and suggest a longer window.
- 8 to 14 posts: name them, and call the result tentative.
- 15 or more: a normal result.

Score each format and platform on its own. Reels and photo posts get separate usuals, so do Shorts
and long videos, and Facebook reels and posts. Never pool two platforms into one usual.

## 5. Work out what the winners share

Compare the posts at 2x or more with the account's typical posts, the ones between 0.75x and
1.33x. If fewer than 3 posts are typical, compare with all the posts under 2x instead and say
so. With fewer than 3 winners, describe each one instead of claiming a pattern.

1. **Reactions per view.** Work out each post's shares, saves, likes and comments per 100 views
   (the count divided by the views, times 100), where the platform shows them. Then take the
   median of those rates for each group. The reference says which counts stand in for shares
   and saves on platforms that name them differently. This is where our studies found the
   difference. Per 100 views, TikTok videos at 5x or more got 0.36 shares against 0.16 for
   typical ones and 0.94 saves against 0.55, the same likes and fewer comments (0.05 against
   0.12). On Instagram, breakout Reels got more likes (3.6 against 2.9) and fewer comments (0.03
   against 0.09). A big post with a quiet comment section is normal: it reached people who watch
   without commenting.
2. **What they say.** Read each winner's caption. For video posts, fetch transcripts for the top 3
   winners and 2 typical posts to compare (the reference names each platform's transcript
   endpoint, 1 credit each). Quote the opening line and the first spoken sentence word for word.
   Never write a hook from memory or present a paraphrase as a quote.
3. **What they are.** Note each winner's topic, format (skit, talking head, tutorial,
   slideshow, clip, text, image) and length, and any collab, quoted post or news hook in its
   caption or transcript. The reference names the fields for format and length.
4. **What didn't matter.** In both studies, length, hashtags and caption length were about the
   same for breakouts and normal posts. Don't credit them unless this account's own posts show
   it.

Comments on a winner can show what people reacted to. Fetching them costs more credits, so offer
it rather than doing it by default.

## 6. Write the report

Use this shape, and give every post a link.

```markdown
# Outliers: @handle on Platform

Checked <date and time, UTC>. <N> posts fetched, <K> kept after the drops, <E> of those 7 to
180 days old. Usual: <median> views (the median of those <E>). Confidence: normal, tentative or
too small.

| # | Post | Posted | Views | Multiple | What stands out |
|---|---|---|---:|---:|---|
| 1 | [opening words of the caption](link) | 2026-11-25 | 5,362,869 | 9.9x | ... |

## Too early to call
Posts under 7 days old, with their multiple so far.

## What the winners share
1. **The pattern.** The evidence, naming the posts by number and giving the per-view figures.

## Hooks, word for word
- "Exact opening line" (#1, transcript)

## Below par
Posts under 0.5x, and anything they have in common.

## Next posts to try
Two or three specific ideas taken from the patterns.

## Caveats
What the public data can't show for this check.
```

- In the table, list every post at 2x or more, best first. If none reaches 2x, list the top 3
  and say the account has no outliers in this window.
- "What stands out" is one line on what sets the post apart: its topic, format, reactions per
  view or a "possibly boosted" mark.
- Quote captions without the links at the end. Describe a post with no words in brackets, like
  [video, no caption].

## 7. Say what the data can't show

Mention the ones that apply to the check you ran:

- Counts are public counts at the time you fetched them. Watch time, reach and follower changes
  aren't public.
- Instagram views are Instagram-only. When a Reel is cross-posted to Facebook, its Facebook views
  aren't included.
- A post boosted with ads can look like an outlier, and public data doesn't show ad spend.
- Threads shows only about the last 20 to 30 posts publicly, so its window is short.
- An X view counts each time a post was shown, text and image posts included, so X views aren't
  comparable with video plays on other platforms.
- "What the winners share" is a reading of the evidence, not proof of what caused the reach.
- Whether the account's usual is itself good for its size is a different question. Our
  benchmarks answer it for
  [TikTok](https://sociavault.com/blog/how-many-views-is-viral-on-tiktok) and
  [Instagram Reels](https://sociavault.com/blog/how-many-views-is-good-on-instagram-reels).

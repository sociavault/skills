---
name: competitor-research
description: Compares two to eight brands or creators side by side on TikTok, Instagram, YouTube, X, Facebook, Threads, Bluesky, Snapchat and Telegram, using public data from the SociaVault API. For each account it measures followers, posting pace, formats, the usual views or engagement per post and how that compares with accounts its size, its outlier posts and its content pillars, then finds what works across the set, the gaps and the content tests to run. Use when someone wants a competitor analysis, a benchmark against rivals, what's working in a niche, or a social strategy built from other accounts. Don't use it for private accounts, for paid ads, or for a single account on its own (use outlier-finder).
license: MIT
metadata:
  author: SociaVault
  version: "1.0.0"
---

# Competitor Research

Follower counts say who's big, not who's winning. A brand with 5 million followers whose posts
get 200,000 views is doing worse for its size than a 50,000-follower creator who gets 40,000.
This skill compares like with like: the same kind of sample for every account, each account
against its own usual, and each usual against accounts of the same size.

It runs the `outlier-finder` method on every account, so install the full set of skills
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

## 2. Settle the set

- **Accounts.** Two to eight, with the user's own account if they want to see where they stand.
  If the user gives names rather than handles, find each official account and confirm the match
  with the user when there's any doubt.
- **Platforms.** The ones the user names. Otherwise fetch the profiles first and keep the
  platforms where most of the accounts are active.
- **Sample.** For every account, the same rule as `outlier-finder`: its latest posts, until 20
  are 7 to 180 days old, leaving out pinned posts, reposts and replies.
- **Budget.** Each account costs a profile request plus 2 to 4 pages of posts per platform, so 5
  accounts on 2 platforms come to about 40 requests. Say the number of credits and ask before
  starting a job over 25 requests. Transcripts and comments cost extra, so offer them for the top
  posts only.

## 3. Fetch

- **Profiles:** [references/profiles.md](references/profiles.md) gives each platform's profile
  endpoint and where the followers, post count, bio and link are.
- **Posts:** the `outlier-finder` skill's `references/platforms.md` gives each platform's post
  list, how it pages and which posts to drop. Snapchat Spotlight and Telegram are in this skill's
  profiles reference, since their posts come with the profile or channel.
- Fetch different accounts in parallel. Pages of one account's list can't be, since each needs
  the last page's cursor.

## 4. Measure each account

Do this per account and per platform:

1. **Followers** from the profile.
2. **Pace:** posts per week over the sample's date span.
3. **Formats:** the share of each format (video, Reel, carousel, photo, text, Short, long video).
4. **The usual:** the median views per post 7 to 180 days old, or the median engagement where the
   platform shows no views, with the number of posts behind it.
5. **For its size:** the usual divided by followers. On TikTok and Instagram Reels, compare it
   with our benchmarks by account size in [references/benchmarks.md](references/benchmarks.md)
   and say whether the account is above, near or below the typical account its size. Other
   platforms have no benchmark here, so compare the accounts with each other only.
6. **Reactions per view:** the median likes and comments per 100 views, plus shares and saves
   where the platform shows them. Work out each post's rate, then take the median.
7. **Outliers:** the posts at 2x or more of the account's own usual and at 5x or more, with the
   top 3 linked.
8. **Pillars:** group the account's posts into 3 to 5 topics from their captions or titles. For
   each, give its share of posts and the median multiple of its posts, so a topic that beats the
   account's usual stands out.
9. **Openings:** the first line of each of the top 3 posts' captions, word for word. For video
   openings, offer the `transcript-to-brief` skill.

Fewer than 8 posts in the window makes an account's usual unreliable: show its numbers marked
tentative, and don't rank it against the others.

## 5. Compare the accounts

- **Who beats their size.** Rank the accounts by the usual divided by followers, not by raw views
  or followers. On TikTok and Reels, add where each sits against the benchmark.
- **What works across the set.** A format or pillar counts as a pattern when it beats its own
  account's usual on at least 2 accounts. Name the posts behind it.
- **Pace and results.** Say whether the accounts that post more get less per post, but don't
  claim one causes the other.
- **Gaps.** Topics or formats nobody covers, ones only one account does well, and platforms where
  the competitors are missing or weak.
- **Tests.** Three to five content tests for the user, each tied to the evidence behind it, with
  the format and platform it suits.

Never compare views across platforms: an X view is counted whenever a post is shown, which isn't
a TikTok or YouTube play.

## 6. Write the report

```markdown
# Competitor research: <niche or brand>

Built <date, UTC>. <A> accounts on <platforms>. Each account's usual comes from its latest
posts 7 to 180 days old.

## Summary
The biggest opportunity, the account most worth studying and the first test to run.

## Snapshot
| Account | Platform | Followers | Posts a week | Usual views | Usual ÷ followers | For its size | Likes per 100 views | Posts at 2x+ | Main format |
|---|---|---:|---:|---:|---:|---|---:|---:|---|

## What's working, account by account
### @account on Platform
- Pillars: topic (share of posts, median multiple)
- Top posts: [opening words](link), 6.2x
- Openings: "exact first line"

## Patterns across the accounts

## Gaps and opportunities
| Opportunity | Evidence | Test |
|---|---|---|

## Tests to run

## Sources

## Caveats
```

- Give every number with the posts it comes from, and every post with its link.
- "For its size" is above, near or below the benchmark median, only on TikTok and Reels.

## 7. Say what the data can't show

Mention the ones that apply:

- Public counts only, at the time you fetched them. Reach, watch time, follower growth and sales
  aren't public.
- A boosted post can look like an outlier, and public data doesn't show ad spend.
- Instagram views are Instagram-only and leave out a cross-posted Reel's Facebook views.
- The benchmarks are medians across many niches, so a niche can sit above or below them.
- "What works" is a reading of the evidence across a few accounts, not proof of cause.

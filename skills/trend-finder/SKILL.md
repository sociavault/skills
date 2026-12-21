---
name: trend-finder
description: Finds the trends worth acting on in a niche from public data through the SociaVault API, across TikTok, YouTube, Threads, Reddit and Pinterest, plus GitHub for tech niches. It pulls this week's searches and trending feeds, keeps the topics, formats, sounds and hashtags that several creators are using, ranks them by how widely and how recently they show up, and turns the strongest into content ideas, with example posts linked. Use when someone asks what's trending in a niche, for trending sounds, hashtags or formats, for a weekly trend brief, or what content to jump on now. Don't use it to predict virality, or for private or logged-in feeds.
license: MIT
metadata:
  author: SociaVault
  version: "1.0.0"
---

# Trend Finder

One viral post isn't a trend. A trend is the same topic, format, sound or joke turning up in many
creators' posts at once, and its window is short. This skill finds those in a niche from this
week's public data and says which are worth making something for.

## 1. Get the data

- If the SociaVault MCP server's tools are available, use them. The tool for each endpoint is
  named in [references/sources.md](references/sources.md).
- Otherwise call the HTTP API: a `GET` to `https://api.sociavault.com` with the key from the
  `SOCIAVAULT_API_KEY` environment variable in the `X-API-Key` header. Never print the key, ask
  for it in the chat or write it to a file. If it isn't set, ask the user to sign up at
  https://sociavault.com/signup and make the key available to the agent.
- If the `sociavault-api` skill is installed, follow its rules for errors, retries and credits.
- A successful answer looks like `{"success": true, "data": {...}, "credits_used": 1}`, with the
  fields under `data`. Lists can come back as objects with numbered keys: read them in key order.
  A failed request has an error status and a body like `{"error": "..."}`, and costs nothing.

## 2. Settle the scope

- **Niche:** in a few words, plus 3 to 6 search terms for it, mixing the topic, the audience's
  problem and the words creators use.
- **Platforms:** TikTok and YouTube by default. Add Threads for conversation, Reddit for what
  people ask and complain about, Pinterest for visual niches (food, home, fashion, weddings) and
  GitHub for developer tools.
- **Region:** trends are local, so use the market's country. TikTok's trending feed and search
  take a region.
- **Window:** the last 7 days by default.
- **Budget:** about 2 requests per search term per platform, plus the trending feeds. A typical
  run is 15 to 25 requests. Ask first if it's more than 25.

## 3. Collect the evidence

Open [references/sources.md](references/sources.md) and use the sources that fit:

- **Searches in the niche:** TikTok video search for this week sorted by likes, YouTube search
  for this week, Threads search, and the niche's subreddits sorted by top of the week.
- **Broad feeds:** TikTok's trending feed in the region and YouTube's trending Shorts. They aren't
  about the niche, so keep only the posts that touch it, and use them to spot formats and sounds
  that are spreading everywhere.
- **Sounds:** for TikTok sounds that recur, the sound's details give how many videos use it.

For each post, keep its platform, link, creator, date, views (or score, or likes), caption or
title, format (talking head, skit, slideshow, tutorial, reaction, list), its sound on TikTok and
the hashtags in its caption. Drop posts outside the window, ads and duplicates.

## 4. Find the trends

- **Candidates:** a topic, format, sound, hashtag or joke that appears in at least 3 posts from at
  least 2 different creators in the window. Look across platforms too: the same idea on TikTok
  and Reddit is a strong sign.
- **Strength:**
  - how many creators use it, and on how many platforms,
  - how recent the posts are (more in the last 3 days means it's still rising),
  - how the posts do for their creators' size, where follower counts are in the answer (views
    divided by followers), rather than raw views,
  - for a TikTok sound, how many videos use it.
- **Label each one:** **rising** (several new creators in the last 3 days), **peaking** (many
  creators across the week), **fading** (most posts are from early in the window and few are new)
  or **niche staple** (it keeps coming back, so it isn't new).
- **Fit:** say whether each trend suits the user's brand and audience. Leave out the ones that
  don't, and say why in a line.

Never call something a trend on the strength of one post, however big.

## 5. Turn trends into ideas

For each trend worth acting on, give one or two content ideas the user can make this week: the
angle, the format and length, the platform and how it connects the trend to the user's niche.
Link two example posts for each, and say how long the window is likely to stay open: days for a
sound or a meme, weeks for a format, longer for a topic.

## 6. Write the brief

```markdown
# Trend brief: <niche>, <date, UTC>

Region: <country>. Window: <dates>. Sources: <platforms and searches>. <N> posts read.

## Trends worth acting on
| Trend | Kind | Label | Creators | Platforms | Evidence | Idea |
|---|---|---|---:|---|---|---|

## Sounds, hashtags and formats
- Sound: "<title>" (<videos using it> videos), in <n> posts here, [example](link)

## Posts to study
- [opening words](link): why it matters

## Ideas for this week
1. **The idea.** The trend behind it, format and platform, examples.

## Left out
Trends that don't fit the brand, and why.

## Caveats
```

To see what's growing rather than what's big, save the evidence and rerun in three or four days.
A trend whose creator count and sound usage have grown since the last run is rising.

## 7. Say what the data can't show

- Public data shows what's posted and how it did, not what each platform's algorithm will push
  next.
- Trending feeds are a sample the platform chose to show, from one region.
- Search results are ranked by each platform, so a niche's quiet trends may not surface.
- Views compared across platforms aren't like for like, and an X view isn't a TikTok play.

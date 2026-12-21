---
name: telegram-channel-check
description: Checks a public Telegram channel before you buy an ad in it, using the SociaVault API and SociaVault's benchmarks from 190 channels. It reads the channel's recent posts, works out what share of its subscribers actually see a post, compares that with channels of the same size and posting pace, looks for signs of bought subscribers or inflated views, estimates how many people an ad would reach and what it costs per 1,000 views, and gives a verdict for each channel. Use when someone asks whether a Telegram channel's subscribers are real, if a channel is worth advertising in, or wants to compare channels for an ad budget. Don't use it for private channels or groups, which have no public preview.
license: MIT
metadata:
  author: SociaVault
  version: "1.0.0"
---

# Telegram Channel Check

A Telegram channel's subscriber count is easy to inflate and hard to check from inside the app.
What it can't fake as easily is how many people see each post. This skill measures that from
public data, compares it with channels like it, and says what an ad there would likely reach.

## 1. Get the data

- If the SociaVault MCP server's tools are available, use them (`telegram_channel_posts`).
- Otherwise call the HTTP API: a `GET` to `https://api.sociavault.com` with the key from the
  `SOCIAVAULT_API_KEY` environment variable in the `X-API-Key` header. Never print the key, ask
  for it in the chat or write it to a file. If it isn't set, ask the user to sign up at
  https://sociavault.com/signup and make the key available to the agent.
- If the `sociavault-api` skill is installed, follow its rules for errors, retries and credits.
- A successful answer looks like `{"success": true, "data": {...}, "credits_used": 1}`, with the
  fields under `data`. A failed request has an error status and a body like `{"error": "..."}`,
  and costs nothing.

## 2. Fetch the channel

`GET /v1/scrape/telegram/channel/posts` with `handle` (the channel's username, from
`t.me/<handle>`). One page holds 20 posts and costs 1 credit.

- The channel is in `data.channel`: subscribers `subscriber_count`, `description`, `is_verified`.
- The posts are in `data.posts`, oldest to newest within a page, each with `url`, `published_at`,
  views `view_count`, reactions `reaction_count` (the total) and `reactions` (each emoji's
  `count`), `text`, and `forwarded_from` when it was forwarded from another channel.
- For older posts, send `data.cursor` as `cursor` while `data.has_more` is true. Fetch a second
  page when the first holds fewer than 5 posts between 1 and 30 days old.

## 3. Measure it

1. **Keep posts 1 to 30 days old.** Views keep coming in on the first day, so leave newer posts
   out. You need at least 5. With fewer, say the channel posts too rarely to judge.
2. **Views per subscriber:** the median views of those posts divided by the subscriber count.
   Use the median, not the average, so one viral post doesn't hide a weak channel.
3. **Pace:** posts per day over the window.
4. **Compare** with the benchmarks below, by size and, above all, by pace.

## 4. Benchmarks

From SociaVault's study of 190 public channels with at least 1,000 subscribers and 3,820 posts 1
to 30 days old, read on 16 December 2026. Source: [How Many Views Is Good on
Telegram?](https://sociavault.com/blog/how-many-views-is-good-on-telegram)

| Subscribers | Median views per subscriber | Top quarter from | Top 10% from |
|---|---:|---:|---:|
| 1,000 to 10,000 | 10.7% | 20.3% | 47.4% |
| 10,000 to 100,000 | 5.7% | 13.4% | 28.1% |
| 100,000 to 1 million | 6.1% | 9.7% | 19.7% |
| Over 1 million (7 channels) | 6.9% | 12.1% | 17.3% |
| All | 6.6% | 13.9% | 28.8% |

| Posts per day | Median views per subscriber |
|---|---:|
| Less than 1 | 18.8% |
| 1 to 5 | 6.7% |
| 5 to 20 | 2.6% |
| More than 20 | 3.9% |

A channel posting 30 times a day at 4% can be as healthy as a daily one at 7%, so compare
channels that post at a similar pace. In the study, 15 of the 190 channels reached under 1% of
their subscribers, most of them file-sharing and deal channels.

## 5. Look for warning signs

- **Under 1% views per subscriber:** most of the subscribers aren't reading, whether they were
  bought, went inactive or joined for a file once. From outside, you can't tell which.
- **Well under the median for its pace,** say under half of it: worth asking the owner why.
- **Views that barely move from post to post** while everything else varies (topic, length, time
  of day) can mean bought views. Telegram rounds views above 1,000 (like 26.4K), so similar
  rounded numbers on a big channel are normal. Judge the spread on the smaller ones.
- **Almost no reactions** on posts with high views, when reactions are switched on (other posts
  in the channel have some).
- **Mostly forwarded posts** (`forwarded_from` set): the channel reposts others rather than
  making its own, and forwarded copies' views add to a post's count.
- **Ad-heavy:** many posts that are promos or sell usernames. The study left out channels where
  a third or more of the posts did.

None of these proves fraud. Report what you see and let the user decide.

## 6. Estimate the ad

- **Likely reach:** the channel's median views per post, which is what a typical post gets.
- **Cost per 1,000 views:** if the user has a price, divide it by the median views and multiply
  by 1,000. Compare channels on this, not on subscribers.
- Say that an ad post may do better or worse than a typical one.

## 7. Write the result

```markdown
# Telegram channel check, <date, UTC>

| Channel | Subscribers | Posts a day | Median views | Views per subscriber | Benchmark for its pace | Signs | Verdict | Cost per 1,000 views |
|---|---:|---:|---:|---:|---:|---|---|---:|
| [@handle](https://t.me/handle) | 52,000 | 3.1 | 3,300 | 6.3% | 6.7% | none | Looks healthy | $12 |

## Each channel
What stands out, with links to the posts behind each sign.

## Caveats
```

Verdicts: **looks healthy** (near or above the benchmark for its pace, no signs), **look closer**
(well under the benchmark, or one sign) and **avoid** (under 1%, or several signs together).

## 8. Say what the data can't show

- Views are the counts Telegram displays, and inflated views exist. Pair views with reactions and
  check again in a week to see how they move.
- A post's views include its forwarded copies, so a little of a small channel's count may come
  from people who never subscribed.
- One check can't show subscriber growth or sudden jumps. A second check a week later can.
- Private channels and groups have no public preview, so they can't be checked.

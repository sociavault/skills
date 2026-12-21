---
name: social-listening
description: Finds and sums up what people are saying in public about a brand, product, person or topic, using the SociaVault API across Reddit, X, TikTok, YouTube, LinkedIn, Threads and Google results. It searches each platform for the names people actually use, sets aside the brand's own posts, sorts mentions by sentiment and theme with word-for-word quotes, compares the brand's share of the conversation with its competitors' and flags risks and opportunities. Use when someone asks what people think of a brand or product, wants brand monitoring, complaints and praise, a reputation check or a social listening brief. Don't use it to claim complete coverage of the web, or for private groups and accounts.
license: MIT
metadata:
  author: SociaVault
  version: "1.0.0"
---

# Social Listening

What a brand says about itself is on its own accounts. What people say about it is spread across
Reddit threads, replies on X, comments under TikToks and posts on LinkedIn. This skill gathers a
fair sample of that public conversation and sums it up with the evidence attached.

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

- **Subject:** the brand, product, person or topic, plus the names people use for it: short
  names, product names, handles, common misspellings. Leave out words that mean other things on
  their own (search "apple iphone" rather than "apple").
- **Competitors:** up to three, if the user wants share of voice. They get the same searches and
  window.
- **Window:** the last 30 days by default. Reddit, LinkedIn and Google take a date filter. On X,
  TikTok, YouTube and Threads, keep the posts inside the window yourself.
- **Platforms:** Reddit and X by default, where people talk most freely, plus TikTok and YouTube
  for consumer brands and LinkedIn for business ones. Google results add reviews, news and forums.
- **Budget:** about 2 requests per name per platform, plus comments on the top 5 mentions. Ask
  before more than 25 requests.

## 3. Collect the mentions

Open [references/sources.md](references/sources.md) for each platform's search and fields.

- Search each name on each platform, and add one problem search per name, such as "<name>
  refund", "<name> vs" or "<name> alternative".
- For every mention, keep its platform, link, date, author, likes or score, comments, and the
  text, word for word.
- **Set aside the brand's own posts and its staff's.** They're marketing, not conversation. Count
  them separately if the user wants to see how often the brand speaks for itself.
- Drop duplicates, ads and posts that only share a word with the subject.
- For the 5 mentions with the most engagement, read the comments with the `comment-insights`
  skill. The replies often matter more than the post.

## 4. Read each mention

Give each mention:

- **Sentiment:** positive, negative, neutral or mixed, toward the subject. Sarcasm counts as what
  it means, not what it says. When you can't tell, say neutral and move on.
- **Type:** complaint, praise, question, comparison, recommendation, news, joke or meme.
- **Theme:** the specific point, such as "price went up" or "streak notifications are annoying".

## 5. Sum it up

- **Volume:** mentions per platform in the window. Say what it's relative to: the competitors, or
  an earlier run. A count on its own means little.
- **Sentiment per platform:** give each platform its own split. Don't average Reddit with
  LinkedIn: their communities speak differently.
- **Themes:** each with its mentions, sentiment, platforms and 1 to 3 quotes with links. A theme
  needs at least 3 mentions from different people.
- **Share of voice:** the subject's mentions against each competitor's, from the same searches,
  and the sentiment of each.
- **Risks:** complaints that are new, spreading or coming from accounts with a big following,
  claims that are false, and anything that looks like the start of a pile-on.
- **Opportunities:** questions nobody official answered, praise worth sharing, and competitors'
  complaints the subject could answer.

## 6. Write the brief

```markdown
# Social listening: <subject>, <date range>

Built <date, UTC>. Names searched: <list>. Platforms: <list>. <N> mentions kept, <B> brand posts
set aside.

## Summary
The main takeaway, the overall mood on each platform and the one thing to act on.

## Volume and sentiment
| Platform | Mentions | Positive | Negative | Neutral or mixed |
|---|---:|---:|---:|---:|

## Themes
| Theme | Mentions | Sentiment | Platforms | Example |
|---|---:|---|---|---|

## Share of voice
| Brand | Mentions | Positive | Negative |
|---|---:|---:|---:|

## Notable posts
- [opening words](link) (platform, likes): why it matters

## Risks

## Opportunities

## Caveats
```

Quote people exactly, and leave their names out unless they're public figures or the user asks.

## 7. Say what the data can't show

- This is a sample of public posts that searches can find, not every mention. Private groups,
  direct messages, stories and deleted posts aren't in it.
- Each platform's search ranks results its own way, so loud posts surface first.
- Sentiment is a reading of the text and gets sarcasm and in-jokes wrong sometimes.
- Engagement shows reach, not truth: a popular complaint can still be wrong.

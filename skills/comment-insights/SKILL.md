---
name: comment-insights
description: Mines public comments for what an audience asks, wants, doubts and complains about, in its own words, using the SociaVault API. Works on TikTok, Instagram, YouTube, X, Facebook, Reddit and Snapchat Spotlight, for one post or several. Use when someone wants the questions, objections, pain points, buying signals or exact customer language in the comments on a video, post or thread, or wants content, FAQ, copy or product ideas drawn from them. It reads a fair sample, weights each comment by its likes, groups the comments into themes with counts and word-for-word quotes, and turns them into actions for the user's goal. Don't use it for private accounts or to profile individual commenters.
license: MIT
metadata:
  author: SociaVault
  version: "1.0.0"
---

# Comment Insights

The comments under a post are the closest thing to a focus group most people get. A thousand of
them are too many to read, and the loudest twenty aren't the whole audience. This skill reads a
fair sample, counts what keeps coming up and quotes people in their own words.

## 1. Get the data

- If the SociaVault MCP server's tools are available, use them. The tool for each endpoint is
  named in [references/comments.md](references/comments.md).
- Otherwise call the HTTP API: a `GET` to `https://api.sociavault.com` with the key from the
  `SOCIAVAULT_API_KEY` environment variable in the `X-API-Key` header. Never print the key, ask
  for it in the chat or write it to a file. If it isn't set, ask the user to sign up at
  https://sociavault.com/signup and make the key available to the agent.
- If the `sociavault-api` skill is installed, follow its rules for errors, retries and credits.
- A successful answer looks like `{"success": true, "data": {...}, "credits_used": 1}`. The
  fields in the reference are under `data`. Some lists come back as objects with numbered keys
  (`{"0": {...}, "1": {...}}`): read them as lists, in the order of the numbers.
- A failed request comes back with an error status and a body like `{"error": "..."}`, without
  `data`. Errors cost nothing. Retry a failed page once, then stop and say so.

## 2. Settle the posts and the goal

- **Posts.** Usually the user links them. For "what does my audience ask", take the account's
  recent posts with the most comments. If the `outlier-finder` skill is installed, its winners
  are a good set. Comments on posts from different accounts can be pooled, but say which post
  each theme comes from.
- **Goal.** If it isn't clear, ask once what the comments are for: content ideas, an FAQ, ad or
  landing-page copy, product ideas, handling objections, or general audience research (the
  default). It changes step 7, not the reading.
- **Budget.** Read up to 200 comments for one post, or up to 100 each for several posts, at most
  5 posts. Page sizes differ by platform, so that's about 8 to 20 requests a post. Before a job
  that needs more than 25 requests, say how many credits it will use and ask first.

## 3. Fetch a fair sample

Open [references/comments.md](references/comments.md) and read the section for each platform.
It gives the endpoint, its order, page size, paging and fields.

- **Order.** Platforms rank comments their own way, so the first page isn't a random sample. Top
  comments show what the crowd agreed with. The newest show what people still ask after the first
  wave. Where you can choose (YouTube's `order`, X's `rankingMode`), spend about three quarters of
  the budget on top comments and the rest on the newest. Instagram lists the newest first, so read
  more pages there and sort by likes yourself.
- **Replies.** Fetch replies only for comments with many replies, or where the creator may have
  answered a question, at most 10 threads in all. Each thread costs at least a request.
- **Keep for each comment:** the text, its likes, its reply count, its date, the post it's on
  and its link if there is one. Note the commenter's handle only to spot duplicates and the
  creator's own comments. Keep the flags the reference lists: written, liked or pinned by the
  creator, and TikTok's own purchase-intent flag.
- **Stop** at the budget, when the comments run out, or when a page repeats the last one.

## 4. Clean the sample

- Set aside exact duplicates, copy-paste spam (the same text from different accounts), link-only
  comments and promos. Count emoji-only comments as reactions, but don't quote them.
- Read the creator's own comments but leave them out of the counts. A creator comment often
  answers the top question or carries a promo link, and it isn't the audience talking.
- Keep slang, misspellings and emoji inside quotes. Don't correct anyone.
- When the comments are in several languages, group them by language (TikTok gives
  `comment_language`). Quote the original and put a translation in brackets after it.

## 5. Tag each comment

Give each comment one or more tags:

- **question**: asks something
- **objection**: a doubt about the claim, the product, the price or the creator
- **pain**: a problem or frustration of their own
- **request**: asks for a follow-up, a feature, a product or a version
- **buying signal**: asks the price or where to get it, or says they bought it or want it
- **praise**
- **confusion**: misread the post
- **debate**: argues with the post or with other commenters
- **joke**
- **off-topic**

Keep each comment's likes with its tags. A comment with 5,000 likes speaks for more people than
one with 2, and the report shows both counts.

## 6. Group the comments into themes

- A theme is a specific point, not a tag: "wants a Spanish version" rather than "requests".
- For each theme, give the number of comments, their total likes, their share of the comments
  you kept, its main tag and 1 to 3 quotes, word for word, each with its likes.
- A theme needs at least 3 comments, unless one comment alone drew a large share of the likes.
  Say which.
- Rank the themes by comments and by likes. When the two orders differ, say so: one viral joke
  can outweigh twenty quiet questions in likes.
- Across several posts, say which themes come up on more than one post.

## 7. Turn the themes into actions

Work from the goal:

- **Content ideas:** the questions and requests the post didn't answer, each tied to its theme
  and quotes.
- **FAQ:** the top questions, each marked answered (by the creator, in the post or a reply) or
  unanswered.
- **Copy:** the exact words people use for the problem and for the result they want, plus each
  objection with an angle for answering it.
- **Product ideas:** the requests and pains, with their counts.
- **Objection handling:** each objection, the quotes behind it and a response angle.

## 8. Write the report

```markdown
# Comment insights: <post, account or topic>

Built <date, UTC>. <P> posts, <C> comments read, <K> kept after cleaning. Goal: <goal>.

## Sources
| # | Post | Platform | Comments on the post | Read | Order |
|---|---|---|---:|---:|---|

## Summary
Three to five sentences: what the audience asks, wants and doubts most.

## Themes
| # | Theme | Tag | Comments | Likes | Share | Example |
|---|---|---|---:|---:|---:|---|

## Questions people ask
- "exact question" (1,204 likes, post #1), answered / unanswered

## Objections and doubts
- **The objection.** "quote" (likes). Angle: how to answer it.

## Buying signals

## Their words, to reuse

## Ideas for <the goal>

## Caveats
```

- Quote each comment exactly as written. Give its likes and the post it's on.
- Share is the theme's comments divided by the comments kept.
- Leave commenters' names and handles out of the report unless the user asks. The words matter
  here, not who wrote them.

## 9. Say what comments can't show

Mention the ones that apply:

- Commenters are a small, vocal part of the audience. In our study of Instagram Reels, the ones
  that broke out got about 3 comments per 10,000 views, against about 9 for typical Reels.
- The order is the platform's, and likes favor early comments, so the sample leans toward the
  first wave.
- Deleted, hidden and filtered comments aren't in the data. Instagram's comment count includes
  replies and hidden comments, so it's higher than what can be read.
- Tags are a reading of the text. Sarcasm and in-jokes are easy to misread, so say when a theme
  depends on reading tone.

---
name: content-repurposer
description: Turns videos, posts and transcripts into new content for other platforms, using public data from the SociaVault API. It picks the sources that already performed, pulls their transcripts, breaks them into reusable pieces (hooks, stories, steps, examples, numbers, quotes), adds the questions viewers asked in the comments, and drafts LinkedIn posts, X threads, Threads posts, short-video scripts, newsletter sections and blog outlines that fit each platform's limits and the user's own voice, with clip times for long videos. Use when someone wants to repurpose a video, podcast or webinar, turn TikToks or Shorts into posts, or build a content calendar from content that worked. Don't use it to copy someone else's content word for word.
license: MIT
metadata:
  author: SociaVault
  version: "1.0.0"
---

# Content Repurposer

A video that worked once holds more than one post: a story for LinkedIn, a list for X, a
30-second clip, a section of a newsletter. This skill takes content that already performed and
turns it into drafts for other platforms, in the user's voice and within each platform's limits.

It uses other skills' references, so install the full set (`npx skills add sociavault/skills`):
`outlier-finder` to pick what performed, `transcript-to-brief` for transcripts and
`comment-insights` for what viewers asked.

## 1. Get the data

- If the SociaVault MCP server's tools are available, use them. The tool for each endpoint is
  named in the other skills' references.
- Otherwise call the HTTP API: a `GET` to `https://api.sociavault.com` with the key from the
  `SOCIAVAULT_API_KEY` environment variable in the `X-API-Key` header. Never print the key, ask
  for it in the chat or write it to a file. If it isn't set, ask the user to sign up at
  https://sociavault.com/signup and make the key available to the agent.
- If the `sociavault-api` skill is installed, follow its rules for errors, retries and credits.
- A successful answer looks like `{"success": true, "data": {...}, "credits_used": 1}`, with the
  fields under `data`. A failed request has an error status and a body like `{"error": "..."}`,
  and costs nothing.

## 2. Settle the job

- **Sources:** links the user gives, or the best posts on their account. For the best, run
  `outlier-finder` and take the winners: content that beat the account's usual is the safest to
  reuse.
- **Whose content:** the user's own content can be reused freely. Someone else's can be used for
  its ideas and structure only: write new words, and credit them when you quote.
- **Targets:** the platforms and formats the user wants. Default: one LinkedIn post, one X thread
  and two short-video scripts per source.
- **Voice:** if the user has an account, read their 10 latest posts to match their tone, length
  and habits (emoji, lists, line breaks). Otherwise ask for one example they like.

## 3. Gather the material

- **Transcripts** for every video source, with the `transcript-to-brief` skill's
  `references/transcripts.md`. Keep the timed version where there is one.
- **Captions and titles** from the post lists.
- **Questions from viewers:** for the top 1 or 2 sources, the questions in the comments, with
  `comment-insights`. A question many people asked makes a good follow-up post.

## 4. Break it into pieces

From each source, pull out the pieces that can stand alone:

- **Hook:** the opening line, word for word. If it's the strongest part, keep it close to the
  original for the user's own content.
- **Story:** a moment with a before and after.
- **Steps or framework:** a list or process.
- **Example, number or result:** anything specific and checkable.
- **Opinion:** a clear stance that people can agree or argue with.
- **Quote:** a line worth repeating as it was said.
- **Question:** what viewers still wanted to know.

For long videos, give each piece's start and end time, so it can be cut as a clip.

## 5. Draft for each platform

Fit each draft to its platform. Keep within these limits, and check them if the user's account
has a different one:

| Platform | Limit | What works |
|---|---|---|
| X | 280 characters a post (longer for paid accounts) | One idea per post. A thread is 4 to 8 posts, with the hook in the first. |
| Threads | 500 characters a post | Conversational. A question at the end invites replies. |
| Bluesky | 300 characters a post | Plain and direct. |
| LinkedIn | 3,000 characters | The first two lines show before "see more", so the hook goes there. Short paragraphs. |
| Instagram caption | 2,200 characters | The first line carries it. Up to 30 hashtags, though a few relevant ones are enough. |
| TikTok caption | 4,000 characters | Short. The video does the work. |
| YouTube | Titles 100 characters, descriptions 5,000 | The title states the payoff. |

- **Short-video scripts:** the hook (first 2 seconds), the body in 3 to 5 beats, and the call to
  action, with an on-screen text line for each beat. Aim for 20 to 45 seconds.
- **Newsletter sections and blog outlines:** a headline, the point in one sentence, the pieces
  in order, and a closing line.
- Write two hooks for each draft, so the user can test them.
- Never invent facts, numbers or quotes that aren't in the sources.

## 6. Hand it over

```markdown
# Repurposed: <source or account>

Built <date, UTC> from <N> sources. Voice taken from <account or example>.

## Sources
| # | Source | Platform | Why it was picked |
|---|---|---|---|

## Pieces
| # | Piece | Type | Source and time | Best for |
|---|---|---|---|---|

## Drafts
### LinkedIn
Hook A / Hook B, then the post.

### X thread

### Short-video scripts

### Newsletter or blog

## Clip times
| Clip | Source | Start | End | Use |
|---|---|---|---|---|

## Follow-ups from viewers' questions
```

Offer a simple calendar: which draft goes out on which day, spread over one or two weeks.

## 7. Say what it can't do

- Drafts are starting points. The user should check them in their own words before posting.
- A post that did well on one platform may not on another, because each audience differs.
- Transcripts miss what's on screen, so visual ideas may need the original video.

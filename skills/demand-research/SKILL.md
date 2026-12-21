---
name: demand-research
description: Tests whether people want a product or idea, using public posts, comments and reviews through the SociaVault API. It searches Reddit, X, TikTok, YouTube and Google results for the problem in people's own words, reads the comments, and for physical products checks competing TikTok Shop listings and their reviews. It then sorts the evidence into pains, workarounds, current alternatives, triggers, objections and signs that people would pay, and gives a demand verdict with its confidence, the exact language to use and tests to run. Use when someone wants to validate a startup or product idea, find pain points in a niche, see what buyers complain about, or find messaging from real customer language. Don't use it as proof of market size.
license: MIT
metadata:
  author: SociaVault
  version: "1.0.0"
---

# Demand Research

People rarely ask for a product by name. They complain about a problem, hack together a fix,
ask if anyone knows a tool, or leave a 2-star review of the thing they bought instead. This
skill collects those signals in public data and weighs them honestly, including the evidence
that the demand isn't there.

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

## 2. Turn the idea into searches

Write 10 to 15 searches before calling anything:

- **The problem**, in the words someone who has it would use, not the founder's.
- **Asking for help:** "how do I <job>", "is there an app for <job>", "best way to <job>".
- **Wishing:** "I wish <thing> could", "why is there no <thing>".
- **Workarounds:** "<job> spreadsheet", "<job> template", "<job> manually".
- **Alternatives:** "<competitor> alternative", "<competitor> vs", "switched from <competitor>".
- **Paying:** "<competitor> price", "worth it", "<category> subscription".

Pick the communities too: the subreddits where the buyers are, and the creators who serve them.

Budget: the searches (15 to 30 requests), comments on the 5 to 8 strongest threads, and for a
physical product 3 to 5 competing listings with a page of reviews each. Say the total and ask
before more than 25 requests.

## 3. Collect the evidence

- **Posts:** run the searches on Reddit, X, TikTok and YouTube with the `social-listening`
  skill's `references/sources.md`, and Google results for forums and reviews.
- **Comments:** for the threads and videos where the problem comes up most, read the comments
  with the `comment-insights` skill. The demand is usually in the replies ("same, I've been
  using a spreadsheet for years").
- **Products:** for a physical product, find the competing listings on TikTok Shop with
  [references/shop.md](references/shop.md). Note each one's price, rating, number of reviews and
  units sold, and read its reviews. The 1- to 3-star reviews show what the current options get
  wrong, and the 5-star ones show what buyers care about.
- Keep every piece of evidence with its link, date and platform, and quote it word for word.

## 4. Sort the signals

Tag each piece of evidence:

- **pain:** the problem itself, and how much it hurts ("I lose 2 hours a week on this")
- **workaround:** what people do today instead (spreadsheets, hiring someone, a hack)
- **alternative:** products they name, and what they think of them
- **trigger:** the moment the problem starts (a new job, a move, a baby, tax season)
- **paying:** signs of willingness to pay: prices mentioned, "I'd pay for", purchases, complaints
  about price
- **objection:** reasons people give for not buying or switching
- **satisfied:** people happy with what they have. This is evidence against demand, so keep it.

## 5. Weigh it

- **Frequency:** how many different people raise each pain, and on how many platforms.
- **Intensity:** strong words, lost time or money, people who say they tried several fixes.
- **Recency:** most evidence in the last year counts more than old threads.
- **Payment:** how many paying signals there are, and the prices people mention.
- **Counter-evidence:** the satisfied users and the objections.

Then give a verdict:

- **Strong:** the same pain from many different people on several platforms, recent, with
  workarounds and paying signals.
- **Medium:** a real pain, but from fewer people, or with weak signs of payment.
- **Weak:** scattered mentions, mostly old, or people satisfied with what exists.

Add your confidence (high, medium or low) based on how much evidence there is. A handful of
comments is never strong demand.

## 6. Write the report

```markdown
# Demand research: <idea>, <date, UTC>

Searches: <count>, on <platforms>. Evidence kept: <N> posts, comments and reviews.

## Verdict
Demand: strong, medium or weak. Confidence: high, medium or low. Why, in three sentences.

## Pains
| Pain | People | Platforms | Exact words | Example |
|---|---:|---|---|---|

## What people do today
Workarounds and alternatives, with what people say about each.

## What sets it off

## Signs people would pay

## Objections and counter-evidence

## Their words, to reuse

## Tests to run
1. **The test.** What it checks, and how to run it cheaply (a landing page, a post, a pre-order).

## Caveats
```

## 7. Say what the data can't show

- Public posts show what people say, not what they'll pay for in the end.
- People who post about a problem are the ones who feel it most, so the sample leans toward the
  painful end.
- TikTok Shop's ratings and units sold are the platform's own figures, and reviews can be
  incentivized: the reference shows how to tell.
- None of this measures market size.

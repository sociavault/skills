# SociaVault skills: social media research for AI agents

Ask your coding agent which of a creator's videos beat their normal, what a competitor's ads are
testing this month, or what 400 comments keep asking. With these skills it works the question like
an analyst would: it pulls the public data from [SociaVault](https://sociavault.com), measures it
against the right baseline, and hands back a report or a CSV that links to every post it used.

One API key covers 25+ platforms: TikTok, Instagram, YouTube, X, Facebook, LinkedIn, Reddit,
Threads, Pinterest, Snapchat, Bluesky, Telegram, Twitch, Kick, TikTok Shop, and the Meta, Google,
LinkedIn and TikTok ad libraries.

## Install

```bash
npx skills add sociavault/skills
```

That works in Claude Code, Codex, Cursor, GitHub Copilot, Gemini CLI, Windsurf, Kiro, Cline, Roo
Code, OpenCode and the other [agents the skills installer supports](https://github.com/vercel-labs/skills/blob/main/docs/agents.md),
all of which read the [Agent Skills](https://agentskills.io) format. To pick one skill or one agent:

```bash
npx skills add sociavault/skills --skill outlier-finder
npx skills add sociavault/skills --agent claude-code --global
```

## Set your API key

```bash
export SOCIAVAULT_API_KEY="sk_live_..."
```

Export it in the terminal you start the agent from, or add it to the agent's environment settings.
No key yet? [Sign up](https://sociavault.com/signup) and copy it from your dashboard. New accounts
get 50 free credits with no card, most requests cost 1 credit, and there are no rate limits. Plans
are on the [pricing page](https://sociavault.com/pricing).

Using the [SociaVault MCP server](https://docs.sociavault.com/mcp-server)? The skills call its
tools when they're there and the HTTP API when they aren't.

## The skills

| Skill | Use it to | You get |
|---|---|---|
| [outlier-finder](skills/outlier-finder/SKILL.md) | Find the posts that beat an account's own usual on TikTok, Instagram, YouTube, X, Facebook, Threads, Bluesky, Telegram, Truth Social, Kwai or Twitch | Every post scored against the account's usual, what the winners share, their hooks word for word and the next posts to try |
| [transcript-to-brief](skills/transcript-to-brief/SKILL.md) | Turn videos from TikTok, Instagram, YouTube, X, Facebook, LinkedIn, Reddit or Kick, or Facebook video ads, into a brief | What each video says, its opening word for word, claims to check, themes, disagreements and original angles |
| [comment-insights](skills/comment-insights/SKILL.md) | Mine the comments on TikTok, Instagram, YouTube, X, Facebook, Reddit or Snapchat Spotlight posts | Themes with counts and likes, questions, objections, buying signals, the audience's exact words and ideas for your goal |
| [competitor-research](skills/competitor-research/SKILL.md) | Compare two to eight brands or creators on TikTok, Instagram, YouTube, X, Facebook, Threads, Bluesky, Snapchat and Telegram | A side-by-side snapshot, what's working for each account, the patterns, the gaps and tests to run |
| [creator-teardown](skills/creator-teardown/SKILL.md) | Work out why one account works | Its positioning, pillars, formats and series, best posts, openings, where its bio link sends people, and what to copy or skip |
| [ad-teardown](skills/ad-teardown/SKILL.md) | Read an advertiser's live ads in the Meta, Google, LinkedIn and TikTok ad libraries | Angles, hooks, offers, proof, CTAs and landing pages, what runs longest, what's being tested and five tests to run in reply |
| [ad-library-monitor](skills/ad-library-monitor/SKILL.md) | Watch an advertiser's ads in the same four libraries over time | A saved baseline, then on each run: new and stopped ads, rewritten copy, new CTAs or landing pages, and ads running 30+ days |
| [trend-finder](skills/trend-finder/SKILL.md) | Find this week's trends in a niche on TikTok, YouTube, Threads, Reddit and Pinterest, plus GitHub for tech | Trends ranked and labeled rising, peaking or fading, the sounds, hashtags and formats behind them, posts to study and ideas for this week |
| [social-listening](skills/social-listening/SKILL.md) | Hear what people say about a brand, product or topic on Reddit, X, TikTok, YouTube, LinkedIn, Threads and Google results | Volume and sentiment by platform, themes with quotes, share of voice against competitors, notable posts, risks and openings |
| [demand-research](skills/demand-research/SKILL.md) | Test whether people want a product or idea, from posts, comments and TikTok Shop reviews | A demand verdict, the pains, what people use today, what sets them off, signs they'd pay, objections, their words and tests to run |
| [influencer-shortlist](skills/influencer-shortlist/SKILL.md) | Turn a campaign brief into creators worth contacting, from TikTok, YouTube and Threads | A ranked shortlist with the evidence for each: fit, usual views, views for their size, brand safety and a public contact route, plus near misses and a CSV |
| [creator-contact-finder](skills/creator-contact-finder/SKILL.md) | Find the public ways to reach a creator or brand on seven platforms and their link-in-bio pages | Emails, booking links, managers and websites, each with where it was found, as a table and a CSV |
| [telegram-channel-check](skills/telegram-channel-check/SKILL.md) | Check a public Telegram channel before you buy an ad in it | The share of subscribers who see a post against 190 benchmark channels of the same size and pace, signs of bought subscribers or views, likely reach and cost per 1,000 views |
| [content-repurposer](skills/content-repurposer/SKILL.md) | Turn videos and posts that already performed into new content in your voice | LinkedIn posts, X threads, Threads posts, short-video scripts and newsletter or blog drafts within each platform's limits, with clip times |
| [sociavault-api](skills/sociavault-api/SKILL.md) | Get any public data the API has, for jobs the other skills don't cover | The right endpoint with its parameters filled in, long lists paged through, credits counted and errors read |

More are on the way. Each skill has its own page at [sociavault.com/skills](https://sociavault.com/skills),
and the setup is in the [docs](https://docs.sociavault.com/agent-skills).

## Things to ask

```text
Which of @duolingo's last 50 TikToks beat its usual, and what do the winners have in common?
```

```text
Read the comments on these three YouTube videos. What do people keep asking that the videos never answer?
```

```text
Compare these four skincare brands on TikTok and Instagram: who posts what, how often, and what's working.
```

```text
Save a baseline of the ads this company runs in the Meta and LinkedIn ad libraries. Next Monday, tell me what changed.
```

```text
Find 15 creators who review budget espresso machines on TikTok and YouTube, with their usual views and a way to reach each one.
```

```text
Is this Telegram channel worth $300 for one ad post? t.me/channelname
```

```text
Would night-shift nurses pay for a meal-planning app? Check Reddit, TikTok and YouTube.
```

```text
Turn our three best YouTube videos from last quarter into a week of LinkedIn posts and an X thread.
```

## How they fit together

```text
your question
     |
     v
a workflow skill (outlier-finder, comment-insights, ad-teardown, ...)
     |   chooses the accounts, the sample and the baseline
     v
sociavault-api  ->  SociaVault API or MCP server  ->  public data on 25+ platforms
     |
     v
a report, a CSV or drafts, linked to every post, comment and ad they came from
```

The workflow skills lean on `sociavault-api` for endpoints, parameters, paging and errors, so each
one can stay about the job itself.

## How the skills work

- **Measured against the right baseline.** A post is compared with the account's own usual, not
  with raw view counts, and on TikTok and Reels also with accounts of the same size, from
  SociaVault's benchmark data. A Telegram channel is compared with 190 channels of its size and
  posting pace.
- **Sourced.** Reports link to the posts, videos, comments and ads they're built from, and quote
  openings, hooks and comments word for word.
- **Credits up front.** Before a job that needs more than 25 requests, the agent says how many
  credits it will use and asks first. Errors cost nothing.
- **Honest about limits.** Every workflow skill ends by saying what the data can't show: watch
  time and reach stay private to the account owner, ad spend and targeting aren't public outside
  Meta's political and issue ads, and comments are a sample.
- **Public data only.** Everything comes from what anyone can see without logging in.
- **Something to act on.** Each run ends with tests to run, ideas or next posts, not a pile of JSON.

## Call the API yourself

- [Quickstart](https://docs.sociavault.com/quickstart) and the [API reference](https://docs.sociavault.com)
- [MCP server](https://docs.sociavault.com/mcp-server), for Claude Desktop, Claude Code, Cursor, VS
  Code, Windsurf, Kiro and other MCP clients:

  ```bash
  claude mcp add sociavault -e SOCIAVAULT_API_KEY=sk_live_... -- npx -y sociavault-mcp
  ```

- [Free tools](https://sociavault.com/tools), no signup: profile viewers, transcripts, an outlier
  finder, a comments-to-CSV export and more
- [Changelog](https://sociavault.com/changelog)

## Kept in line with the docs

The endpoint references in [`skills/sociavault-api/references/`](skills/sociavault-api/references/)
are generated from the [API docs](https://docs.sociavault.com) by
[`tools/build-api-references.mjs`](tools/build-api-references.mjs). To rebuild them:

```bash
node tools/build-api-references.mjs
```

## Feedback

A skill got something wrong, or there's one you'd like? [Open an issue](https://github.com/sociavault/skills/issues).

## License

[MIT](LICENSE)

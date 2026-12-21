# SociaVault skills

[![skills.sh](https://skills.sh/b/sociavault/skills)](https://skills.sh/sociavault/skills)

[Agent Skills](https://agentskills.io) for [SociaVault](https://sociavault.com), the API for public
social media data from 25+ platforms: TikTok, Instagram, YouTube, X, Facebook, LinkedIn, Reddit,
Threads, Pinterest, Snapchat and more. A skill teaches your coding agent how to do a task well, so it
calls the right endpoint the first time instead of guessing.

## Install

```bash
npx skills add sociavault/skills
```

Then give your agent your API key. Export it in the terminal you start the agent from, or add it to
the agent's environment settings:

```bash
export SOCIAVAULT_API_KEY="sk_live_..."
```

No key yet? [Sign up](https://sociavault.com/signup) and copy it from your dashboard. New accounts
get 50 free credits, and most requests cost 1 credit.

Using the [SociaVault MCP server](https://docs.sociavault.com/mcp-server)? The skills use its tools
when they're available.

## Skills

| Skill | What it does |
|---|---|
| [sociavault-api](skills/sociavault-api/SKILL.md) | Finds the right endpoint for a task and fills its parameters, pages through long lists, keeps track of credits and reads errors, for every endpoint in the docs. |
| [outlier-finder](skills/outlier-finder/SKILL.md) | Finds the posts that beat an account's own usual on TikTok, Instagram, YouTube, X, Facebook, Threads, Bluesky, Telegram, Truth Social, Kwai and Twitch, and works out what the winners have in common. |
| [transcript-to-brief](skills/transcript-to-brief/SKILL.md) | Turns public videos from TikTok, Instagram, YouTube, X, Facebook, LinkedIn, Reddit and Kick, and Facebook video ads, into a sourced brief: what each video says, openings word for word, claims to check, themes, disagreements and original angles. |
| [comment-insights](skills/comment-insights/SKILL.md) | Mines the comments on TikTok, Instagram, YouTube, X, Facebook, Reddit and Snapchat Spotlight posts for questions, objections, pains, requests and buying signals, with counts, likes and word-for-word quotes, then turns them into ideas for your goal. |
| [competitor-research](skills/competitor-research/SKILL.md) | Compares two to eight brands or creators on TikTok, Instagram, YouTube, X, Facebook, Threads, Bluesky, Snapchat and Telegram: followers, pace, formats, the usual per post against accounts their size, outliers and pillars, then the gaps and tests to run. |
| [ad-library-monitor](skills/ad-library-monitor/SKILL.md) | Saves a baseline of an advertiser's live ads in the Meta, Google, LinkedIn and TikTok ad libraries, then reports what changed on each run: new and stopped ads, rewritten copy, new CTAs or landing pages, and ads running 30+ days. |
| [ad-teardown](skills/ad-teardown/SKILL.md) | Tears down an advertiser's live ads in the Meta, Google, LinkedIn and TikTok ad libraries: angles, hooks, offers, proof, CTAs and landing pages, which run longest, what's being tested, and five tests to run in reply. |
| [creator-teardown](skills/creator-teardown/SKILL.md) | Explains why one account works: positioning, pillars and which beat its usual, outliers, series, openings word for word, pace, views for its size and where its bio link sends people, then what to copy and what not to. |
| [influencer-shortlist](skills/influencer-shortlist/SKILL.md) | Turns a campaign brief into a checkable creator shortlist: searches on TikTok, YouTube and Threads, then fit with evidence, usual views, views for its size, reactions, pace, brand safety and a public contact route, with a CSV. |
| [trend-finder](skills/trend-finder/SKILL.md) | Finds the trends worth acting on in a niche across TikTok, YouTube, Threads, Reddit, Pinterest and GitHub: topics, formats, sounds and hashtags several creators use this week, ranked and labeled rising, peaking or fading, with ideas and examples. |
| [social-listening](skills/social-listening/SKILL.md) | Sums up what people say about a brand, product or topic across Reddit, X, TikTok, YouTube, LinkedIn, Threads and Google results: sentiment per platform, themes with quotes, share of voice against competitors, risks and opportunities. |
| [demand-research](skills/demand-research/SKILL.md) | Tests whether people want a product or idea from posts, comments and TikTok Shop reviews: pains, workarounds, alternatives, triggers, objections and signs people would pay, with a demand verdict, their exact words and tests to run. |
| [content-repurposer](skills/content-repurposer/SKILL.md) | Turns videos, posts and transcripts that already performed into LinkedIn posts, X threads, Threads posts, short-video scripts, newsletter sections and blog outlines in your voice, within each platform's limits, with clip times. |
| [creator-contact-finder](skills/creator-contact-finder/SKILL.md) | Finds the public ways to reach a creator or brand for business: emails, booking links, managers and websites from bios, business fields and link-in-bio pages on seven platforms, each with its source, as a table and CSV. |
| [telegram-channel-check](skills/telegram-channel-check/SKILL.md) | Checks a public Telegram channel before you buy an ad: what share of subscribers see a post against 190 benchmark channels of the same size and pace, signs of bought subscribers or views, likely reach and cost per 1,000 views. |

More skills are on the way. Browse them at [sociavault.com/skills](https://sociavault.com/skills), and read the setup in the [docs](https://docs.sociavault.com/agent-skills).

## Kept in line with the docs

The endpoint references in [`skills/sociavault-api/references/`](skills/sociavault-api/references/)
are generated from the [API docs](https://docs.sociavault.com) by
[`tools/build-api-references.mjs`](tools/build-api-references.mjs). To rebuild them:

```bash
node tools/build-api-references.mjs
```

## License

[MIT](LICENSE)

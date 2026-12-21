---
name: transcript-to-brief
description: Turns public videos into a sourced brief using transcripts from the SociaVault API. The brief covers what each video says, its opening line word for word, the claims worth checking, the themes and disagreements across the set and original content angles. Works on TikTok, Instagram, YouTube, X, Facebook, LinkedIn, Reddit and Kick videos and on Facebook video ads, starting from links, an account's latest videos or a topic search. Use when someone wants to summarize or compare videos, pull hooks and quotes, research what creators say about a topic, or brief a writer from a set of videos. Don't use it to copy a creator's script, or for private videos.
license: MIT
metadata:
  author: SociaVault
  version: "1.0.0"
---

# Transcript to Brief

Watching twelve videos to find out what people say about a topic takes an hour. Reading their
transcripts takes minutes, as long as you keep track of who said what. This skill turns a set of
public videos into a brief someone can check: every point links to the video it came from, every
quote is word for word, and new ideas are kept apart from what the videos say.

## 1. Get the data

- If the SociaVault MCP server's tools are available, use them. The tool for each endpoint is
  named in [references/transcripts.md](references/transcripts.md).
- Otherwise call the HTTP API: a `GET` to `https://api.sociavault.com` with the key from the
  `SOCIAVAULT_API_KEY` environment variable in the `X-API-Key` header. Never print the key, ask
  for it in the chat or write it to a file. If it isn't set, ask the user to sign up at
  https://sociavault.com/signup and make the key available to the agent.
- If the `sociavault-api` skill is installed, follow its rules for errors, retries and credits.
- A successful answer looks like `{"success": true, "data": {...}, "credits_used": 1}`. The
  fields in the reference are under `data`. Some lists come back as objects with numbered keys
  (`{"0": {...}, "1": {...}}`): read them as lists, in the order of the numbers.
- A failed request comes back with an error status (400, 404, 500 and so on) and a body like
  `{"error": "..."}`, without `data`. Errors cost nothing.

## 2. Settle the set of videos

Start from whatever the user gives you:

- **Links.** Use them as given and drop duplicates (the same video ID twice).
- **An account.** Fetch its latest videos (the `outlier-finder` skill's reference lists each
  platform's endpoint, and so does `sociavault-api`). Take the latest 12. If the user wants to
  know what works for the account, run `outlier-finder` first and take its winners plus a few
  typical videos to compare.
- **A topic.** Turn the user's question into a short search query ("learn spanish fast", not just
  "spanish") and search TikTok and YouTube with the endpoints in the reference. Keep the 12
  videos whose title or caption best matches the question. On TikTok, keep the search to recent
  videos with `date_posted`. On YouTube, older videos are fine if they still match. Show the list
  with each video's account and views before fetching transcripts, so the user can swap any out.

Mark any video whose caption says it's an ad (`#ad`, "sponsored", "publi"), so the brief doesn't
treat a paid script as advice.

Keep a pass to 12 videos by default. With more, ask the user to pick, or to agree to the cost.

If the goal isn't clear, ask once what the brief is for. The most common goal is planning the
user's own videos: weight the openings, gaps and angles. To brief a writer, weight the main points
and proof. To check what competitors claim, weight the claims and disagreements.

## 3. Fetch the transcripts

Open [references/transcripts.md](references/transcripts.md) and read the section for each
platform in the set. It gives the endpoint, where the text is, whether there are timestamps and
what an answer without a transcript looks like.

- Make one request per video. Different videos can be fetched in parallel.
- Give each video a status:
  - **available**: the speech is there.
  - **partial**: part of the speech is missing, most often the lines in a second language. A
    Spanish lesson transcribed in English loses its Spanish.
  - **none**: no speech or no captions.
  - **too long**: over the platform's limit (Instagram's is 2 minutes).
  - **failed**: the request errored twice. Retry a failed request once. If it fails again, mark
    it failed, even when the error says the video doesn't exist: a video you found in a search,
    or that the user linked, may still be there. In a topic set, replace it with the next unused
    video from the same search that matches the question. Keep both in the Sources table and say
    so in the review flags.
- Don't turn on paid options in the first pass. TikTok's AI fallback costs 10 credits a video,
  and Instagram's transcription of videos over 2 minutes costs 10 credits per started minute.
  When videos come back without a transcript, list them, say what each option would cost and
  let the user choose.
- Keep each video's caption or title, account, date, length and views from the list or search
  answer. A caption is context, not speech: never present it as something said in the video.

## 4. Clean the text, but keep the original

- Strip timestamps and caption formatting to read the text. Keep the timed version, where the
  platform has one, so each quote can carry its time.
- Drop sound tags such as `[Music]` and collapse doubled spaces. YouTube's text has both.
- Captions that scroll repeat words ("I think I'm right, I think I'm right"). Read past the
  repeats, and don't quote them as if they were spoken twice.
- Inside quotes, keep the words exactly as transcribed, slips included. Don't fix spelling,
  capitals or punctuation, and don't add punctuation an automatic transcript left out.
- Machine transcripts mishear, most often on names, numbers and brand terms. YouTube marks its
  automatic tracks (`kind` is `asr`), and the Instagram and X transcripts are made by AI. Check
  names and numbers against the caption or title. When a line still looks garbled, mark the
  quote as approximate or leave it out.

## 5. Read each video

For every video with a transcript, note:

- **Opening:** the first spoken sentence, word for word, with its time. Skip sound tags. When the
  transcript has no punctuation, quote up to the first natural break, about 25 words at most.
- **Promise:** what the viewer gets for watching.
- **Main points:** the steps, argument or story in order, in your own words.
- **Proof:** the examples, numbers, demos or stories offered as evidence.
- **Claims to check:** facts and statistics, health, money or legal advice, anything said about a
  named person or company, and what the creator says about their own product or a sponsor's.
- **Ask:** the call to action, if there is one.
- **Lines worth quoting:** up to 2, word for word.

A quote's time is the start of the caption line it begins in, written as minutes and seconds
(`0:41`, `12:29`).

## 6. Look across the set

- **Themes.** Group what the videos say. A theme needs at least 2 videos behind it. A point made
  in only one video is a single-source observation: list those separately.
- **Openings.** Name the device each opening uses: a question, a bold claim or statistic, the
  viewer's problem, a mistake to avoid, the result first, a list or the creator's identity. One
  opening can use more than one, and you can add a device when none fits. Count each one.
- **Disagreements.** Where videos contradict each other, quote both sides. Say when a
  disagreement is only partial because the videos mean different situations.
- **Gaps.** Questions the videos raise but don't answer, and angles nobody covers. Original ideas
  usually come from here. A gap found in the speech may be covered on screen, so say how sure you
  are.
- **What performs.** Raw views from different accounts aren't comparable. Where the answers have
  them, compare views per follower and saves and shares per 100 views instead (TikTok's search
  answer has all three), and say which themes and openings the strongest videos share. For
  videos from one account, use each one's multiple of the account's usual (the `outlier-finder`
  skill works it out).
- **Packaging.** Note how the captions, titles and calls to action work, such as a question to
  answer in the comments, a request to save or a link in the bio.

## 7. Draft original angles

Write 3 to 5. Each one gets a working title, the audience problem it answers, the platform and
length it suits, a suggested structure, the sources it builds on and how it differs from them.
Don't reuse a creator's script, distinctive phrasing or sequence of examples. These are ideas to
test, not predictions of views.

If the user wants to know what viewers actually ask, offer to fetch comments on the strongest
videos, and say what it costs.

## 8. Write the brief

Use this shape.

```markdown
# Brief: <topic or account>

Built <date, UTC> from <N> videos, <A> of them with full transcripts. Goal: <goal>.

## Sources

| #   | Video                          | Account  | Platform | Posted | Length |   Views | Transcript |
| --- | ------------------------------ | -------- | -------- | ------ | ------ | ------: | ---------- |
| 1   | [title or opening words](link) | @account | TikTok   | <date> | 0:58   | <views> | available  |

## Summary

Three to five sentences on what the set says.

## What each video says

### 1. [title or opening words](link)

- Opens: "exact first sentence" (0:00)
- Promise:
- Main points:
- Proof:
- Claims to check:
- Ask:
- Quotes: "..." (0:41)

## Themes

| Theme | Videos | Evidence |
| ----- | ------ | -------- |

Single-source observations:

## Openings, word for word

- "..." (#1, 0:00)

## What performs

## Where they disagree

## Claims to check

## Gaps

## Original angles

### Working title

Audience problem, platform and length, structure, sources it builds on, how it differs.

## Review flags

Failed or partial transcripts, approximate quotes, ads, paid options not used and the limits
below.
```

- N counts every video tried, failed ones included.
- Posted is the date the platform gives, in UTC. YouTube search gives only an age such as "1 year
  ago": write that, since its `publishedTime` is worked out from the same text.
- A video's link text is its title. TikTok videos have no titles, so use the opening words, in
  quotes.
- After the Sources table, refer to videos by their number.

## 9. Say what the transcripts can't show

Mention the ones that apply:

- Transcripts cover speech only. Text on screen, images and music aren't in them, so a video
  that works visually can read as thin.
- Lines in a second language are often missing, which matters most in language lessons.
- A caption can say something the video doesn't.
- Machine transcripts mishear. Flagged quotes are approximate.
- Some videos have no transcript to get: LinkedIn exposes one only for some videos, Kick clips
  without captions have none, and Instagram's standard transcription stops at 2 minutes.
- What the videos claim isn't checked here. The brief flags claims, and checking them is a
  separate job unless the user asks for it.

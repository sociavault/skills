# GitHub

Generated from SociaVault's API docs (https://docs.sociavault.com). Every request is a GET to `https://api.sociavault.com` with the key in the `X-API-Key` header. 10 endpoints.

## User

`GET /v1/scrape/github/user` (MCP tool `github_user`)

Get a GitHub user's public profile: name, bio, company, location, links and counts.

Parameters:
- `handle`: GitHub username, like `torvalds`. Send `handle` or `url`.
- `url`: GitHub profile URL (https://github.com/<username>). Send `handle` or `url`.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `login`: Username
- `name`: Display name
- `bio`: Profile bio
- `company`: Company
- `location`: Location
- `blog`: Website
- `twitter_username`: X (Twitter) username
- `public_repos`: Number of public repositories
- `followers`: Follower count
- `following`: Following count
- `created_at`: When the account was created

## User Repositories

`GET /v1/scrape/github/user/repositories` (MCP tool `github_user_repositories`)

List a GitHub user's public repositories, 30 a page, with stars, forks, language, topics and license.

Parameters:
- `handle`: GitHub username, like `kentcdodds`. Send `handle` or `url`.
- `url`: GitHub profile URL (https://github.com/<username>). Send `handle` or `url`.
- `type` (one of `owner`, `all`, `member`): Which repositories: `owner` (the default), `all` or `member`.
- `sort` (one of `created`, `updated`, `pushed`, `full_name`): Order: `updated` (the default), `created`, `pushed` or `full_name`.
- `direction` (one of `asc`, `desc`): `asc` or `desc`. Without it, `full_name` sorts ascending and the others descending.
- `cursor`: The page number from the previous response's `cursor`. Leave it out for the first page.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `repositories`: Repositories (`name`, `full_name`, `description`, `language`, `stars_count`, `forks_count`, `topics`, `license`, `pushed_at`)
- `cursor`: Send it back for the next page
- `has_more`: Whether this page is full, so another may follow

## User Pull Requests

`GET /v1/scrape/github/user/pull-requests` (MCP tool `github_user_pull_requests`)

List the pull requests a GitHub user opened, newest first, 30 a page.

Parameters:
- `handle` (required): GitHub username, like `torvalds`.
- `since`: Only pull requests opened on or after this date (YYYY-MM-DD).
- `until`: Only pull requests opened on or before this date (YYYY-MM-DD).
- `cursor`: The page number from the previous response's `cursor`. Leave it out for the first page.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `pull_requests`: Pull requests (`title`, `repo`, `state`, `created_at`, `url`)
- `cursor`: Send it back for the next page
- `has_more`: Whether another page follows

## User Activity

`GET /v1/scrape/github/user/activity` (MCP tool `github_user_activity`)

Get a month of a GitHub user's contribution activity, as their profile shows it, newest month first.

Parameters:
- `handle`: GitHub username, like `kentcdodds`. Send `handle` or `url`.
- `url`: GitHub profile URL (https://github.com/<username>). Send `handle` or `url`.
- `year`: The year to read, like `2025`. This year by default.
- `cursor`: From the previous response's `cursor`: each page goes one month back.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `username`: Username
- `year`: The year
- `month`: The month this page covers, like `December 2026`
- `activity`: That month's activity (`summary`, like "Created 554 commits in 19 repositories", and `details`)
- `no_activity`: True when the month has none
- `cursor`: Send it back for the month before

## User Followers

`GET /v1/scrape/github/user/followers` (MCP tool `github_user_followers`)

List a GitHub user's followers, 30 a page.

Parameters:
- `handle`: GitHub username, like `torvalds`. Send `handle` or `url`.
- `url`: GitHub profile URL (https://github.com/<username>). Send `handle` or `url`.
- `cursor`: The page number from the previous response's `cursor`. Leave it out for the first page.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `followers`: Followers (`login`, `id`, `avatar_url`, `url`, `type`)
- `cursor`: Send it back for the next page

## User Following

`GET /v1/scrape/github/user/following` (MCP tool `github_user_following`)

List the accounts a GitHub user follows, 30 a page.

Parameters:
- `handle`: GitHub username, like `kentcdodds`. Send `handle` or `url`.
- `url`: GitHub profile URL (https://github.com/<username>). Send `handle` or `url`.
- `cursor`: The page number from the previous response's `cursor`. Leave it out for the first page.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `following`: Accounts followed (`login`, `id`, `avatar_url`, `url`, `type`)
- `cursor`: Send it back for the next page

## User Contributions

`GET /v1/scrape/github/user/contributions` (MCP tool `github_user_contributions`)

Get a GitHub user's contribution calendar for a year: the total and each day's count.

Parameters:
- `handle`: GitHub username, like `torvalds`. Send `handle` or `url`.
- `url`: GitHub profile URL (https://github.com/<username>). Send `handle` or `url`.
- `year`: The year, like `2025`. This year by default.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `contributions.total_contributions`: Contributions in the year
- `contributions.days`: One entry per day (`date`, `contribution_count`, `color`, `intensity` from 0 to 4)
- `contributions.year`: The year
- `contributions.username`: Username

## Repository

`GET /v1/scrape/github/repository` (MCP tool `github_repository`)

Get a public GitHub repository: description, language, stars, forks, topics, license and dates.

Parameters:
- `url` (required): Repository URL (https://github.com/<owner>/<repo>).

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `repository.full_name`: Owner and name
- `repository.description`: Description
- `repository.language`: Main language
- `repository.stars_count`: Stars
- `repository.forks_count`: Forks
- `repository.open_issues_count`: Open issues
- `repository.topics`: Topics
- `repository.license`: License
- `repository.pushed_at`: Last push

## Trending Repositories

`GET /v1/scrape/github/trending/repositories` (MCP tool `github_trending_repositories`)

Get GitHub's trending repositories, for any or one programming language, spoken language and time range.

Parameters:
- `language`: A programming language, like `javascript`. All languages by default.
- `since` (one of `daily`, `weekly`, `monthly`): `daily` (the default), `weekly` or `monthly`.
- `spoken_language_code`: Only repositories in this spoken language, as a two-letter code like `en`.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `repositories`: Trending repositories in order (`rank`, `full_name`, `description`, `language`, `stars_count`, `forks_count`, `stars_today`, `built_by`)
- `since`: The time range
- `language`: The language asked for

## Trending Developers

`GET /v1/scrape/github/trending/developers` (MCP tool `github_trending_developers`)

Get GitHub's trending developers, for any or one programming language and time range.

Parameters:
- `language`: A programming language, like `python`. All languages by default.
- `since` (one of `daily`, `weekly`, `monthly`): `daily` (the default), `weekly` or `monthly`.

Credits: 1 credit per request.

The answer:

**Key Response Fields:**
- `developers`: Trending developers in order (`rank`, `username`, `name`, `url`, `avatar_url`, `popular_repository`)
- `since`: The time range
- `language`: The language asked for

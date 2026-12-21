# Errors

A failed request answers JSON with an `error` message, and it costs no credits. Read the message
first: it usually says what to fix.

## 400: a parameter is missing or wrong

The `error` names the problem, and some answers add an `example`:

```json
{ "error": "TikTok handle is required", "example": "?handle=username" }
```

Fix the parameter and send the request again. Check the parameter's description in the platform's
reference file for the form it expects: a handle without the `@`, a full link, or an ID.

## 401: the key wasn't accepted

- `SOCIAVAULT_API_KEY` is missing, empty, or has spaces or quotes around it.
- The key went in `Authorization: Bearer`. API keys go in the `X-API-Key` header.
- The key has the wrong form. Keys start with `sk_live_`.

Don't print the key while checking it. If it still fails, ask the user to copy the key again from
https://sociavault.com/dashboard.

## 402: not enough credits

The key works, but the account doesn't have enough credits for this request. The answer says how
many the request needs and how many are left:

```json
{ "error": "Insufficient credits", "required": 1, "available": 0 }
```

Check the balance with `GET /v1/credits` and tell the user. Credits can be bought at
https://sociavault.com/pricing. A balance that reads 0 right after a purchase usually means the key
belongs to another account: keys belong to an account, and each account has its own balance.

## 403: the content can't be shown

The content exists but isn't public, for example an age-restricted Instagram post. Tell the user.
Retrying won't change the answer.

## 404: not found or not public

The account, post or video doesn't exist, was removed, or is private. Tell the user and check the
handle, link or ID they gave. Retrying won't help.

Some endpoints answer 200 instead and put the reason in `data`. Check `data` before using an
answer.

## 429, 500, 502 and 504: the platform or the service didn't answer

The platform didn't answer in time, limited this one request, or the service failed while reading
it. These aren't problems with the key or the parameters.

Wait a few seconds and send the same request again, at most twice. If it keeps failing, tell the
user and suggest trying again later. Persistent failures can be reported to support@sociavault.com.

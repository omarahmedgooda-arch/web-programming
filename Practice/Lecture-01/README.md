# Lecture 01 - Try It Yourself: Dissect a URL & a Request

**Files:** [url.html](url.html) · [url.js](url.js)

## 1. Dissect a URL

`https://example.com:8080/docs/intro.html?lang=en&page=2#setup`

| Part | Value |
| --- | --- |
| protocol | `https:` |
| host | `example.com:8080` |
| path | `/docs/intro.html` |
| query (`lang`) | `en` |
| fragment | `#setup` (never sent to the server) |

When I changed it to my own GitHub Pages URL, the host became `omarahmedgooda-arch.github.io` and the port disappeared, because `https` uses port 443 by default.

## 2. Inspect a Request (DevTools → Network)

First request when loading my repository page:

| Method | Status | Content-Type |
| --- | --- | --- |
| GET | 304 | text/html |

`304 Not Modified` means the browser already had the page cached, so the server did not send it again.

# Assignment 5: Gradebook Online

**Lecture:** 09 - Async JavaScript & AJAX
**Live Page:** [View Live Gradebook](https://omarahmedgooda-arch.github.io/web-programming/Assignment-5/)
**Files:** [index.html](index.html) · [style.css](style.css) · [app.js](app.js) · [students.json](students.json) · [subjects.json](subjects.json)

Extends the [Assignment 4](../Assignment-4/) Mini Gradebook so the data comes from the server.

## Requirements

| # | Requirement | Where |
| --- | --- | --- |
| 1 | Starting students in `students.json`, loaded with `fetch` + `async` / `await` | `getJSON()`, `loadData()` |
| 2 | Loading message, friendly error, `res.ok` check | `#status`, `getJSON()` |
| 3 | 5 s timeout with `AbortSignal.timeout()` | every `fetch` call |
| 4 | Form POSTs the student as JSON to `jsonplaceholder.typicode.com/posts`, shows the returned `id`, button disabled while sending | form `submit` listener |
| 5 | `students.json` and `subjects.json` loaded in parallel with `Promise.all` | `loadData()` |
| 6 | **Bonus:** `loadStudents` written with `async` / `await` and with `.then()` | `loadStudents()`, `loadStudentsThen()` ("Reload with .then()" button) |
| 7 | **Bonus:** Weather card: city → Open-Meteo geocoding → forecast | `getWeather()` |

## How to Run

Open the folder with **Live Server** (or the GitHub Pages link). Opening `index.html` directly from the disk will not work, because `fetch` cannot read local files.

## Testing the Error Message

Rename `students.json` (for example to `students1.json`) and reload: the page shows *"Could not load students (HTTP 404)"* instead of failing silently.

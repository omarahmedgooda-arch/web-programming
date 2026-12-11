# Assignment 4: Mini Gradebook

**Lecture:** 08 - JavaScript Functions, Objects & DOM
**Live Page:** [View Live Gradebook](https://omarahmedgooda-arch.github.io/web-programming/Assignment-4/)
**Files:** [index.html](index.html) · [style.css](style.css) · [app.js](app.js)

## Requirements

| # | Requirement | Where |
| --- | --- | --- |
| 1 | Array of student objects (`name`, `grade`, `subject`) | `students` in `app.js` |
| 2 | Form adds a student with `submit` + `preventDefault()` | `form.addEventListener("submit", ...)` |
| 3 | `render()` uses `createElement` + `textContent` (no `innerHTML`) | `render()` |
| 4 | Average with `reduce`, passing (≥ 60) with `filter` | `showSummary()` |
| 5 | Delete button on each item, then re-render | `deleteStudent()` |
| 6 | **Bonus:** filter the view by subject with `filter` | subject buttons |
| 7 | **Bonus:** save in `localStorage` with `JSON.stringify` / `JSON.parse` | `save()` |
| 8 | **Bonus:** sort with `toSorted((a, b) => b.grade - a.grade)` | "Sort by grade" checkbox |

## Notes

- The script is loaded in `<head>` with `defer`, so the elements exist before it runs.
- The array is the truth: every change edits `students` and then calls `render()`.
- Students below 60 are shown in red using the `fail` class.

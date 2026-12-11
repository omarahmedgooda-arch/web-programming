# Lecture 04 - Try It Yourself

**Files:** [index.html](index.html) · [style.css](style.css)

## 1. Build Your Type Scale

At the 16px default (multiply the rem by 16):

| Selector | rem | px |
| --- | --- | --- |
| `h1` | 3rem | 48px |
| `h2` | 2.25rem | 36px |
| `p` | 1.125rem | 18px |
| `.fine-print` | 0.75rem | 12px |

**Bonus:** with `html { font-size: 125%; }` (20px) everything scales together: 60px, 45px, 22.5px, 15px.

## 2. em or rem?

| | At 100% (16px) | At 125% (20px) |
| --- | --- | --- |
| `.btn` font-size (1.125rem) | 18px | 22.5px |
| `.btn` padding (0.5em 1em) | 9px / 18px | 11.25px / 22.5px |
| `.badge` (0.75em of .btn) | 13.5px | ≈ 16.9px |

`rem` follows the root, `em` follows the element's own (or parent's) font size.

## 3. Box Math

With the default `content-box` the field is:

```
320px (100%) + 2 × 12px padding + 2 × 2px border = 348px  → 28px too wide
```

Fix: `box-sizing: border-box;` on `.search`, so the field is exactly 320px.

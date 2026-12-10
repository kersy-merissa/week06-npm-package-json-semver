# Task 3 — Package evaluation: moment vs dayjs vs date-fns

Compared on npmjs.com and bundlephobia.com.

> Download numbers change every week — these are approximate, checked in December 2026.

|                                 | moment                                                                                        | dayjs                        | date-fns                                         |
| ------------------------------- | --------------------------------------------------------------------------------------------- | ---------------------------- | ------------------------------------------------ |
| Weekly downloads                | ~35–50 million                                                                                | ~65–105 million              | ~95–120 million                                  |
| Size (min + gzip, bundlephobia) | ~72 KB (whole library)                                                                        | ~3 KB core (+ small plugins) | ~1–2 KB per function you import (tree-shakeable) |
| Maintenance                     | **Legacy — in maintenance mode.** The team itself recommends other libraries for new projects | Actively maintained          | Actively maintained                              |
| Style                           | Mutable objects (`date.add()` changes the original)                                           | Immutable, moment-like API   | Immutable plain functions (`addDays(date, 3)`)   |
| Tree-shaking                    | No — you always get everything                                                                | Partly (core + plugins)      | Yes — only imported functions are bundled        |
| License                         | MIT                                                                                           | MIT                          | MIT                                              |

## Which would I choose for a small app?

**dayjs.** It's tiny (~3 KB), very popular, actively maintained, MIT-licensed and immutable. Its API is easy to read: `dayjs().add(3, "day").format("DD/MM/YYYY")`.

**date-fns** is just as good a choice, especially in a bigger app that needs many date functions, because tree-shaking means you only ship what you use.

**Not moment** — it's in maintenance mode, it's large (users on mobile data download all ~72 KB), and its mutable objects cause bugs (the same reference problem from Week 5 Day 2).

## Could `Intl.DateTimeFormat` replace them?

**For formatting dates — yes.** It's built into every browser and Node, so it costs 0 KB:

```js
new Intl.DateTimeFormat("en-GB", { dateStyle: "long" }).format(new Date())
// "10 December 2026"
```

`Intl.RelativeTimeFormat` also covers "3 days ago" style text.

**Not completely** — `Intl` only _formats_. It can't easily do date maths (add 3 days, difference between two dates, start of the week) or parse custom formats. For a small app that only displays dates, `Intl` is enough — no package needed. Once you need date calculations, add dayjs or date-fns. (The new `Temporal` API will cover date maths in the future, but it isn't supported in every browser yet.)

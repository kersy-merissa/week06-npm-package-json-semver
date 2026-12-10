# Task 2 — Semver drills

Which of `1.2.3`, `1.2.9`, `1.3.0`, `1.9.9`, `2.0.0` does each range allow?

| Range     | Meaning                                     | 1.2.3 | 1.2.9 | 1.3.0 | 1.9.9 | 2.0.0 |
| --------- | ------------------------------------------- | :---: | :---: | :---: | :---: | :---: |
| `^1.2.3`  | ≥ 1.2.3 and < 2.0.0 (minor + patch updates) |  ✅   |  ✅   |  ✅   |  ✅   |  ❌   |
| `~1.2.3`  | ≥ 1.2.3 and < 1.3.0 (patch updates only)    |  ✅   |  ✅   |  ❌   |  ❌   |  ❌   |
| `1.2.3`   | exactly 1.2.3                               |  ✅   |  ❌   |  ❌   |  ❌   |  ❌   |
| `>=1.3.0` | 1.3.0 or anything newer                     |  ❌   |  ❌   |  ✅   |  ✅   |  ✅   |

## Allowed versions

- `^1.2.3` → **1.2.3, 1.2.9, 1.3.0, 1.9.9**
- `~1.2.3` → **1.2.3, 1.2.9**
- `1.2.3` → **1.2.3**
- `>=1.3.0` → **1.3.0, 1.9.9, 2.0.0**

## Why

- `^` (caret) lets the **minor and patch** numbers go up, but never the **major** — because a new major (2.0.0) may contain breaking changes.
- `~` (tilde) lets only the **patch** number go up — bug fixes only.
- A plain version is pinned exactly.
- `>=1.3.0` allows **2.0.0** too, so it can install breaking changes — that's why the notes say to avoid it.

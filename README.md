# Week 06 - npm Packages, package.json & Semantic Versioning

# Week 06 · Day 5 — npm Packages, package.json & Semantic Versioning

Classwork for **Advanced Frontend Web Development**, Week 6 (HTTP, APIs & Node.js), Day 5.

**Activity:** From script to CLI package — `notes-cli`, a command-line notes app you can run from any folder.

- **Student:** Merissa
- **Instructor:** Derrick Mugisha

## Classwork tasks

| Task                                              | Where to find it                                                     |
| ------------------------------------------------- | -------------------------------------------------------------------- |
| 1. Anatomy quiz                                   | [`answers/1-anatomy-quiz.md`](answers/1-anatomy-quiz.md)             |
| 2. Semver drills                                  | [`answers/2-semver-drills.md`](answers/2-semver-drills.md)           |
| 3. Package evaluation (moment / dayjs / date-fns) | [`answers/3-package-evaluation.md`](answers/3-package-evaluation.md) |
| 4. Build a CLI                                    | `bin/notes.js`, `src/notes.js`, `package.json` (this project)        |
| 5. Audit                                          | [`answers/5-audit.md`](answers/5-audit.md)                           |
| Self-check                                        | [`answers/self-check.md`](answers/self-check.md)                     |

## How to run

Requires **Node.js 22 or newer** (`node -v`).

```bash
git clone https://github.com/kersy-merissa/week06-npm-package-json-semver.git
cd week06-npm-package-json-semver
npm ci          # installs the exact versions from package-lock.json
npm link        # makes the "notes" command available in every folder
```

Then, from **any** folder:

```bash
notes add "Revise semver"
notes list
notes remove 1
notes clear
notes help
```

Without linking, you can also run it with npm scripts:

```bash
npm start -- add "Revise semver"
npm start -- list
```

Remove the global command later with `npm unlink -g notes-cli`.

## How Task 4 meets the requirements

| Requirement                      | How                                                                           |
| -------------------------------- | ----------------------------------------------------------------------------- |
| `type`                           | `"type": "module"` — ES modules (`import` / `export`)                         |
| `bin`                            | `"bin": { "notes": "./bin/notes.js" }` + `#!/usr/bin/env node` shebang        |
| `engines`                        | `"engines": { "node": ">=22" }`                                               |
| scripts `start`, `dev`, `format` | `node bin/notes.js` · `node --watch bin/notes.js list` · `prettier --write .` |
| `chalk` as a dependency          | runs when users use the CLI (coloured output)                                 |
| `prettier` as a devDependency    | only used while developing (formatting code)                                  |
| Coloured output                  | **green** = success, **red** = errors, **dim** = hints                        |
| `npm link` works from any folder | notes are saved in `~/.notes-cli.json` (home folder), not the project folder  |
| `node_modules` not in the repo   | listed in `.gitignore`; `package-lock.json` **is** committed                  |

## Project structure

```
week06-npm-package-json-semver/
├── bin/
│   └── notes.js          ← the "notes" command (shebang + calls run)
├── src/
│   └── notes.js          ← app logic: add, list, remove, clear, help
├── answers/
│   ├── 1-anatomy-quiz.md
│   ├── 2-semver-drills.md
│   ├── 3-package-evaluation.md
│   ├── 5-audit.md
│   └── self-check.md
├── .gitignore            ← node_modules/ is never committed
├── .prettierrc           ← Prettier settings (no semicolons)
├── .prettierignore
├── package.json
├── package-lock.json     ← exact installed versions (committed)
└── README.md
```

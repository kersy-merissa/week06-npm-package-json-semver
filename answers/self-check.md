# Self-check answers

**1. What's the difference between dependencies and devDependencies? Where does vite go?**
`dependencies` are needed to run the app (code that runs for users, e.g. `react`, `axios`). `devDependencies` are only needed while developing or building (e.g. `eslint`, `prettier`). **Vite goes in devDependencies** — it builds the app, but users never run it.

**2. Why is node_modules ignored but package-lock.json committed?**
`node_modules` is huge, OS-specific, and can be recreated at any time with `npm install`. `package-lock.json` records the **exact** version of every installed package, so everyone (teammates, CI) gets the same versions and avoids "it works on my machine" bugs.

**3. When do you use npm ci instead of npm install?**
When you want a clean, exact copy of what the lock file says without changing anything — in CI pipelines, Docker builds, or after cloning a project. `npm install` is for adding or changing packages.

**4. A package goes from 3.8.1 to 4.0.0. What does that tell you?**
The **major** number changed, so there are **breaking changes**. My code may need updating — read the changelog / migration guide before upgrading.

**5. Does ^2.1.0 allow 2.9.0? 3.0.0? Does ~2.1.0 allow 2.2.0?**

- `^2.1.0` allows **2.9.0 — yes** (same major).
- `^2.1.0` allows **3.0.0 — no** (new major).
- `~2.1.0` allows **2.2.0 — no** (tilde only allows patch updates: ≥ 2.1.0 and < 2.2.0).

**6. Name four things to check before installing a new package.**

1. Do I really need it, or can the platform do it (`fetch`, `structuredClone`, `Intl`)?
2. Weekly downloads — popular means better tested.
3. Last publish / recent commits — is it still maintained?
4. Bundle size on bundlephobia, the license, open issues, and the **exact spelling** of the name (typosquatting).

**7. What three steps turn a script into a command you can run from any folder?**

1. Add the shebang `#!/usr/bin/env node` as the first line of the entry file.
2. Declare the command in `package.json`: `"bin": { "notes": "./bin/notes.js" }`.
3. Run `npm link` to make the command available everywhere on your machine.

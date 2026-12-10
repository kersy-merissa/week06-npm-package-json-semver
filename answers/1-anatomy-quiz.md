# Task 1 — Anatomy quiz

The `package.json` of my Week 5 Vite project, with one line explaining each field and each dependency.

> The version numbers are what `npm install` wrote on my machine — yours may differ.

```json
{
  "name": "week5-vite-project",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "devDependencies": {
    "vite": "^7.0.0"
  },
  "dependencies": {
    "@tailwindcss/vite": "^4.1.0",
    "tailwindcss": "^4.1.0"
  }
}
```

## Fields

| Field             | What it means                                                                      |
| ----------------- | ---------------------------------------------------------------------------------- |
| `name`            | The project's name — lowercase, no spaces. Only has to be unique if published.     |
| `private: true`   | Stops me from accidentally publishing this app to npm.                             |
| `version`         | The project's version in semver (`MAJOR.MINOR.PATCH`). `0.0.0` = not released yet. |
| `type: "module"`  | `.js` files are ES modules, so I can use `import` / `export`.                      |
| `scripts.dev`     | `npm run dev` starts the Vite dev server with hot reload.                          |
| `scripts.build`   | `npm run build` makes the optimised production files in `dist/`.                   |
| `scripts.preview` | `npm run preview` serves the built `dist/` folder to test it before deploying.     |

## Dependencies

| Package             | Where it is     | Explanation                                                                                                                         |
| ------------------- | --------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `vite`              | devDependencies | Dev server and bundler. Only used while developing/building — users never download Vite itself. ✅ correct place.                   |
| `tailwindcss`       | dependencies    | Generates the CSS. It runs at **build time**, and only the finished CSS reaches users, so it really belongs in **devDependencies**. |
| `@tailwindcss/vite` | dependencies    | The plugin that connects Tailwind to Vite — also build-time only, so it also belongs in **devDependencies**.                        |

## dependencies vs devDependencies — my conclusion

The question is: _"Does this code run when a user uses the app?"_

- In this project **nothing** from npm runs in the user's browser — Vite bundles everything into plain HTML, CSS and JS. So all three packages are really dev tools.
- Tailwind's install guide uses plain `npm install`, which is why they ended up in `dependencies`.
- For a Vite frontend app this difference is mostly about clarity (the bundle is the same). For a Node server or a published package it matters, because `npm install --omit=dev` in production skips devDependencies.

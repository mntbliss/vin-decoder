## [VIN Decoder](https://vin-decoder-fawn.vercel.app/)

<p align="center">
  <img src="./docs/screenshot2.png" alt="" width="960" />
</p>

**Decode** — enter a VIN and read the filled vehicle fields. Recent keeps the last 3 in cache (`localStorage`).

**Variables** — NHTSA field catalog. Open a row for that field’s description.

### Overview

- [`src/main.tsx`](src/main.tsx) — boots React and the router
- [`src/App.tsx`](src/App.tsx) — page routes
- [`src/pages/HomePage.tsx`](src/pages/HomePage.tsx) — decode form, history, results
- [`src/pages/VariablesPage.tsx`](src/pages/VariablesPage.tsx) — field list
- [`src/pages/VariableDetailPage.tsx`](src/pages/VariableDetailPage.tsx) — one field’s detail
- [`src/api/nhtsa.ts`](src/api/nhtsa.ts) — NHTSA calls and success / warning / error

#### Folders

- [`src/components`](src/components) — shared UI (layout, VIN form, history, results)
- [`src/types`](src/types) — VIN decode and NHTSA data shapes
- [`src/utils`](src/utils) — VIN validation, `localStorage` history, HTML sanitize
- [`src/hooks`](src/hooks) — cached NHTSA variable list
- [`src/styles`](src/styles) — theme CSS and shared class names

### How to Run

> Clone the repo, open directory in vscode/any other code redactor and run:

```bash
npm install
npm run dev
```

---

> [Node.JS](https://nodejs.org/en) should be pre-installed
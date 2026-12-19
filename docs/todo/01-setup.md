# Level 0: Setup

## 1. Create the monorepo
Work on: project root
Goal:
- apps/web (React + Vite), apps/api (Express), docs/
- Root package.json with npm workspaces
- Decide: build inside old repo (keeps 25 commits) or start clean
Hint: run the PowerShell folder script, then `npm create vite@latest apps/web`.

## 2. Scaffold the API
Work on: apps/api/package.json
Goal:
- express, cors, dotenv, @prisma/client, prisma (dev), nodemon (dev)
- scripts: dev, start
Hint: `npm init -y` inside apps/api, use `"type": "module"` or stay CommonJS, pick one and stay consistent.

## 3. One command to run both
Work on: root package.json
Goal:
- `npm run dev` starts web + api together
Hint: `concurrently` package.

## 4. Env files
Work on: apps/api/.env, apps/web/.env
Goal:
- .env.example committed, real .env ignored
Hint: web reads `import.meta.env.VITE_API_URL`.

## 5. Docs cleanup
Work on: docs/
Goal:
- Move these TODO files in
- Delete Curator/QA/Publisher docs, keep StyleGuide.md
- Rewrite README for single Admin

## 6. First commit
Goal:
- `chore: monorepo setup` pushed to GitHub

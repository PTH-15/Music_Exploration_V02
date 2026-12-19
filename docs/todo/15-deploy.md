# Level 96: Deploy

Rule: do a "hello world" deploy of the API right after Level 20, then redeploy as you go.

## 1. Database
Goal:
- Neon production database, separate from dev
- `prisma migrate deploy` in the release step

## 2. API container
Work on: apps/api/Dockerfile, .dockerignore
Goal:
- Small production image, runs as non-root, listens on PORT
- App is stateless: no files or sessions on local disk

## 3. API host (pick ONE cloud)
Goal:
- AWS (App Runner or ECS) or Azure (App Service / Container Apps)
- Env vars set in the cloud console, never in the image
- Health check on /api/health

## 4. Web host
Goal:
- Cloudflare Pages for apps/web
- VITE_API_URL points to production API

## 5. Cloudflare in front
Goal:
- DNS, SSL, caching for public routes, WAF/rate rules
- Do not cache /api/admin/* or auth routes

## 6. Cookies and CORS in production
Goal:
- sameSite none + secure, CORS allows only the real frontend domain

## 7. CI/CD
Work on: .github/workflows/
Goal:
- On push: install, lint, build, test, deploy
Hint: GitHub Actions, secrets stored in repo settings.

## 8. Monitoring
Goal:
- Logs visible, uptime ping on /api/health, error alerts

## 9. Test
- Fresh browser on mobile data, login works, public pages load, admin CRUD works live

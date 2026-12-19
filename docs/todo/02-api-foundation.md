# Level 10: API Foundation

## 1. Move old Express code
Work on: apps/api/src
Goal:
- Old routes/controllers/services moved into the new structure
- Remove EJS, views, and res.render calls
- Every endpoint returns JSON

## 2. Config
Work on: src/config/env.js, src/config/db.js
Goal:
- Load and validate env vars once
- Single Prisma client instance exported
Hint: crash on startup if DATABASE_URL is missing.

## 3. Middleware
Work on: src/middleware/
Goal:
- asyncHandler wrapper
- Central error handler with consistent JSON error shape
- 404 handler
- CORS allowing only CLIENT_URL

## 4. Health route
Work on: src/routes/health.js
Goal:
- GET /api/health returns { ok: true }
Hint: you will reuse it for the cloud deploy test.

## 5. Route layout
Goal:
- /api/admin/* (protected later)
- /api/public/* (read-only)

## 6. Test
- Start API, hit /api/health, trigger a fake error and check the JSON shape

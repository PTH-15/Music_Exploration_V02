# Level 20: Admin Auth (the only role)

## 1. Admin credentials
Work on: apps/api/.env, src/config/env.js
Goal:
- ADMIN_EMAIL, ADMIN_PASSWORD_HASH, JWT_SECRET in env
- No signup, no users table
Hint: generate the hash once with bcrypt in a throwaway script.

## 2. Login route
Work on: src/routes/auth.js, src/controllers/authController.js
Goal:
- POST /api/auth/login, POST /api/auth/logout, GET /api/auth/me
- JWT in httpOnly cookie
Hint: cookie-parser, jsonwebtoken, bcrypt.

## 3. Protect admin routes
Work on: src/middleware/requireAdmin.js
Goal:
- Everything under /api/admin/* requires the cookie
- Public routes stay open

## 4. Cookie settings
Goal:
- Local: sameSite lax. Production (separate domains): sameSite none + secure
- fetch uses credentials: "include", CORS credentials: true
Hint: this breaks most often at deploy, test early.

## 5. React side
Work on: apps/web/src/pages/admin/Login, components/ProtectedRoute
Goal:
- Login page, protected admin routes, redirect when logged out
- Logout button

## 6. Test
- Wrong password rejected, no cookie = 401, logout clears access, rate limit login attempts

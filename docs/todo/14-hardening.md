# Level 92: Hardening

## 1. Validation
Work on: src/middleware/validate.js, schemas
Goal:
- zod schemas for every admin write route
- Same error shape returned to React forms

## 2. Security basics
Goal:
- helmet, rate limiting (strict on login), body size limit
- No stack traces in production responses
- Secrets only in env

## 3. Frontend polish
Goal:
- Loading, error, and empty states everywhere
- Confirm dialogs on every delete
- Form errors shown next to fields

## 4. Tests on risky parts
Goal:
- Duplicate MBID handling, delete relations, playlist reorder, auth middleware
Hint: vitest or jest + supertest, no need to test everything.

## 5. Data check script
Goal:
- Script that flags missing covers, albums with no songs, artists with no genres

## 6. Code cleanup
Goal:
- Remove dead code, console.logs, unused packages

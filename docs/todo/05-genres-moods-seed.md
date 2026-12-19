# Level 25: Genres, Moods, Seed

## 1. Seed script
Work on: apps/api/prisma/seed.js
Goal:
- Genres from StyleGuide (Hip-Hop, DHH, Drill, Trap, Pop, Rock, Jazz, Indie, R&B, Electronic)
- Moods (Chill, Energetic, Romantic, Sad, Aggressive, Party, Motivational, Focus, Late Night)
Hint: use upsert so the seed is safe to rerun.

## 2. Read routes
Work on: routes + controllers for genres and moods
Goal:
- GET /api/admin/genres, /api/admin/moods
- Forms load options from the API, never hardcoded in React

## 3. Optional admin add
Goal:
- Add new genre through admin only, with duplicate check (case-insensitive)
Hint: style guide says no duplicate or similar genres.

## 4. Test
- Run seed twice, no duplicates

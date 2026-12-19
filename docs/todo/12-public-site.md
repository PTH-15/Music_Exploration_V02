# Level 80: Public Site

## 1. Public API
Work on: src/routes/publicRoutes.js (separate from admin)
Goal:
- GET artists, artist by id, album by id, playlists, playlist by id
- Only PUBLISHED playlists, never drafts
- Read-only, no auth
Hint: separate file so drafts can never leak by mistake.

## 2. Layout
Work on: apps/web/src/components/layout
Goal:
- Navbar, footer, responsive grid, loading and empty states

## 3. Home page
Goal:
- Featured playlists, new albums, browse by genre/mood

## 4. Artist page
Goal:
- Banner, bio, genres, albums grid, songs list

## 5. Album page
Goal:
- Cover, type, artists, release date, tracklist, song links

## 6. Playlist page
Goal:
- Description, theme/mood, ordered songs, Spotify embed

## 7. Song details
Goal:
- Best Moments (click to jump, or link to Spotify timestamp where possible)
- Favorite Verses with reasons

## 8. Routing
Goal:
- Clean URLs with slugs or IDs, 404 page
- Keep all fetch calls in apps/web/src/api/ (makes a future Next.js move easy)

## 9. Test
- Draft playlist not reachable, deleted item gives 404, mobile layout

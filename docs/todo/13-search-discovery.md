# Level 85: Search and Discovery

## 1. Search API
Goal:
- GET /api/public/search?q= returns artists, albums, songs, playlists
- Case-insensitive
Hint: Prisma `contains` with `mode: "insensitive"` first, Postgres full-text only if slow.

## 2. Search UI
Goal:
- Search bar in navbar, debounced input, grouped results

## 3. Filters
Goal:
- Filter by genre and mood on artists/albums/playlists

## 4. Pagination
Goal:
- Every list endpoint takes page and limit, returns total
- UI: simple pager or load more

## 5. Indexes
Goal:
- Add DB indexes for the columns you search and filter
- Check slow queries in Prisma logs

## 6. Test
- Typo-free search, empty results message, filter + pagination together

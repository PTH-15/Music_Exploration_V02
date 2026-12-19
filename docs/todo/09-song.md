# Level 60-68: Song CRUD

## 1. Backend foundation
Work on: services/song.js, controllers/songController.js, routes/songRoute.js
Goal:
- Multiple artists, multiple genres
- Belongs to an album, track number, duration, Spotify ID
- Create, update, delete work correctly

## 2. Songs inside Album (and Artist Manage)
Goal:
Artist Manage -> Albums -> Album -> Songs list
- Songs section on Artist Manage shows all songs by this artist
- Each row: track no., title, other artists, genres, Edit / Delete

## 3. Add Song button
Goal:
- Button on the album block, goes to /admin/albums/:id/songs/new
- Separate page, same philosophy as albums

## 4. Song form page
Work on: pages/admin/songs/SongForm
Goal:
Fields: Title, Album, Artists, Genres, Track Number, Duration, Spotify ID/Link, MusicBrainz ID
- Album's artist pre-selected, more can be added
- Accept a full Spotify URL and extract the ID

## 5. MusicBrainz tracklist import
Goal:
Album -> Import Tracklist -> preview list -> confirm -> songs created
Hint: use `prisma.$transaction` so a half-imported tracklist never saves.

## 6. Duplicates
Goal:
- Unique MusicBrainz ID, warn on same title in same album

## 7. Edit and delete
Goal:
- Edit returns to Artist Manage
- Delete removes Best Moments, Favorite Verses, and playlist entries for that song (confirm first)

## 8. Test
- Manual add, import tracklist, collab song, edit, delete, duplicate MBID

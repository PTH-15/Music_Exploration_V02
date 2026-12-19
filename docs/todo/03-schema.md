# Level 15: Prisma Schema

## 1. Core models
Work on: apps/api/prisma/schema.prisma
Models: Artist, Album, Song, Genre, Mood, Tag
Goal:
- Album <-> Artist many-to-many
- Album <-> Genre many-to-many
- Song <-> Artist many-to-many
- Song <-> Genre many-to-many
- Artist <-> Genre, Artist <-> Mood, Artist <-> Tag many-to-many
- No primary genre

## 2. Fields
Goal:
- Album: title, type enum (ALBUM, EP, SINGLE, COMPILATION, LIVE), releaseDate, coverUrl, musicbrainzId (unique, nullable)
- Song: title, albumId, trackNumber, durationSec, spotifyId, musicbrainzId (unique, nullable)
- Artist: name, bio, imageUrl, bannerUrl, musicbrainzId (unique, nullable)

## 3. Content models
Models: BestMoment, FavoriteVerse, Playlist, PlaylistSong
Goal:
- BestMoment: songId, timestampSec, title?, description?
- FavoriteVerse: songId, verse, reason
- Playlist: title, description, theme, mood, status enum (DRAFT, PUBLISHED), spotifyPlaylistId?, coverUrl?
- PlaylistSong: playlistId, songId, order

## 4. Delete rules
Goal:
- Decide onDelete per relation (artist delete vs albums shared with other artists, album delete cascades songs, song delete cascades moments/verses)
Hint: shared albums should NOT vanish when one artist is deleted.

## 5. Indexes
Goal:
- Index names/titles you will search, plus foreign keys

## 6. Migrate
- `npx prisma migrate dev --name init`
- `npx prisma studio` to check tables

# Level 35: MusicBrainz Service

## 1. Client
Work on: apps/api/src/services/musicbrainzService.js
Goal:
- Search artist, get artist's release groups, get release details with tracklist
- Required User-Agent header (app name + contact)
- Always request JSON (`fmt=json`)

## 2. Rate limit
Goal:
- Max about 1 request per second
Hint: small queue or `p-limit` with a 1s delay. Retry once on 503.

## 3. Caching
Goal:
- Cache repeated lookups (in memory first, DB table later if needed)

## 4. Cover art
Goal:
- Try Cover Art Archive by release/release-group ID
- Return null when not found, never throw
- Cover is never mandatory

## 5. Normalize output
Goal:
- Map MusicBrainz shapes to your own form shapes (title, type, date, artists, MBID, coverUrl)
- Map MB types to your enum (Album, EP, Single, Compilation, Live)
Hint: MB dates can be "2019" or "2019-05", handle partial dates.

## 6. Admin search routes
Work on: routes/musicbrainzRoute.js
Goal:
- GET /api/admin/mb/artists?q=, /mb/artists/:mbid/albums, /mb/albums/:mbid
- Admin-only

## 7. Test
- Search a known artist, an artist with no covers, a very common name, fast repeated clicks

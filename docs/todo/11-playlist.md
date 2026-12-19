# Level 75: Playlists

## 1. Backend foundation
Work on: services/playlist.js, controllers/playlistController.js, routes/playlistRoute.js
Goal:
- Fields: title, description (50-150 words), theme, mood, genres, cover URL
- Status: DRAFT or PUBLISHED (no QA step)
- Create, update, delete

## 2. Playlist list page
Work on: pages/admin/playlists/PlaylistList
Goal:
- List with status badge, filter Draft/Published
- Playlists are the one exception that gets its own admin list (they are not tied to one artist)

## 3. Playlist form
Goal:
- Same form for Add and Edit
- Title rules from style guide (no "Playlist 1", no clickbait)

## 4. Song picker
Goal:
- Search songs, add to playlist, remove
- Drag to reorder
Hint: store an `order` int on PlaylistSong, rewrite orders in one transaction on reorder.

## 5. Spotify link
Goal:
- Paste Spotify playlist URL, extract and store the ID
- Show the embed preview in admin
Hint: regex on `playlist/([A-Za-z0-9]+)`.

## 6. Publish toggle
Goal:
- Publish only if title, description, theme, mood, genres, and at least one song exist
- Unpublish anytime

## 7. Test
- Reorder, remove song, bad Spotify URL, publish with missing fields blocked

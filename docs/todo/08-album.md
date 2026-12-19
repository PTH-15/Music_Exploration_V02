# Level 45-55: Album CRUD

## 1. Backend foundation
Work on: services/album.js, controllers/albumController.js, routes/albumRoute.js
Goal:
- Multiple artists, multiple genres
- Type: Album / EP / Single / Compilation / Live
- Create, update, delete work correctly
- No primary genre

## 2. Albums inside Artist Manage
Work on: ArtistManage page, artistController, services/album.js
Goal:
Admin -> Artists -> Manage Artist -> Albums section -> Album cards
Each card: cover, title, type, other artists, genres, Edit / Delete

## 3. Add Album button
Work on: ArtistManage page
Goal:
- Button goes to a separate page: /admin/artists/:id/albums/new
- No global /admin/albums page

## 4. Album form page
Work on: pages/admin/albums/AlbumForm
Goal:
Fields: Title, Album Type, Artists, Genres, Release Date, Cover Image URL, MusicBrainz ID
- Coming from Artist Manage, that artist is pre-selected
- Other artists can be added (checkbox or multi-select)
- Same component for Add and Edit

## 5. MusicBrainz album import
Work on: AlbumForm, musicbrainzService, mb routes
Goal:
Add Album -> Search MusicBrainz -> albums of THIS artist -> select -> form auto-filled
Hint: pass the artist's MBID to filter releases, show type and year in the result list.

## 6. Editable cover
Goal:
MB album -> try cover -> found? auto-fill : empty/manual URL -> admin can always edit
- Show a live preview of the cover URL

## 7. Save album
Work on: services/album.js, albumController
Goal:
Album: Artists[], Genres[], Type, Release Date, Cover, MusicBrainz ID
- Duplicate MusicBrainz ID returns a clear message
- Duplicate title for the same artist is warned
Hint: use a Prisma transaction when connecting artists and genres.

## 8. Edit album
Goal:
Artist Manage -> Album -> Edit -> Edit page -> Save -> back to Artist Manage

## 9. Delete album
Goal:
- Confirm dialog showing how many songs will be removed
- Delete songs, their moments/verses, and playlist links safely
- Other artists keep their other albums

## 10. Final Artist Manage view
Artist
 |- Genres
 |- Albums (Artists, Genres, Edit / Delete)
 |- Songs

## 11. Test
- Manual create -> appears under artist -> edit -> update -> delete
- MusicBrainz flow -> select -> auto-fill -> edit cover -> save
- Collab album shows under both artists

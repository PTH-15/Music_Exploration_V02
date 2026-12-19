# Level 30: Artist CRUD + Artist Manage hub

## 1. Backend foundation
Work on: services/artist.js, controllers/artistController.js, routes/artistRoute.js
Goal:
- Create, update, delete, get one (with albums, songs, genres), list
- Multiple genres, moods, tags
- Duplicate check by name and MusicBrainz ID

## 2. Artists list page
Work on: apps/web/src/pages/admin/artists/ArtistList
Goal:
- Table of artists, search box, Add Artist button
Hint: this is the only list page you need. No global albums/songs lists.

## 3. Artist form (Add + Edit)
Work on: pages/admin/artists/ArtistForm, components/ArtistForm
Goal:
- Name, bio, genres, moods, tags, image URL, banner URL, MusicBrainz ID
- One form component, `initialValues` prop for edit
- Bio length 100-300 words per style guide (show a counter)

## 4. Artist Manage page (the hub)
Work on: pages/admin/artists/ArtistManage
Goal:
Artist
 |- Details + Genres
 |- Albums (filled in Level 45)
 |- Songs (filled in Level 60)
Hint: build the layout now with empty sections so later steps only fill them in.

## 5. MusicBrainz import
Goal:
Add Artist
   |
Search MusicBrainz
   |
Select result
   |
Form auto-filled
   |
Edit, then Save
(Done after Level 35)

## 6. Delete safely
Goal:
- Confirm dialog
- Do not delete albums/songs shared with other artists
- Show what will be affected before confirming

## 7. Test
- Create, edit, delete, duplicate name, duplicate MBID

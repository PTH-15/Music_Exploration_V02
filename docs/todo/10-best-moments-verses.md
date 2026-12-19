# Level 70: Best Moments + Favorite Verses

## 1. Song Manage page
Work on: pages/admin/songs/SongManage
Goal:
- Song details + two sections: Best Moments, Favorite Verses

## 2. Best Moments backend
Work on: services/bestMoment.js, controller, routes
Goal:
- Fields: song, timestamp, title (optional), description (optional)
- Store timestamp as seconds, show as mm:ss
- No duplicate timestamps on the same song
Hint: small helper to parse "02:14" into 134 and back.

## 3. Best Moments UI
Goal:
- Inline add form, edit, delete, sorted by timestamp
- Validate timestamp is not beyond song duration (if duration known)

## 4. Favorite Verses backend
Goal:
- Fields: song, verse, reason (required)
- Create, update, delete

## 5. Favorite Verses UI
Goal:
- Inline add/edit/delete
- Reason must explain why it is memorable (style guide)
Hint: lyrics are copyrighted, keep the verse short and put effort into the reason, that part is yours.

## 6. Test
- Add moments out of order (they sort), delete a song (they disappear), bad timestamp rejected

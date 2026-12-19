# Music Exploration: TODO Index (Level 0 to 100)

Solo project. One role: Admin (me). React UI, Express API, Prisma, Neon Postgres.
Work top to bottom. Finish and test one file before starting the next.

| Level | File | What |
|-------|------|------|
| 0   | 01-setup.md | Monorepo, apps, git |
| 10  | 02-api-foundation.md | Express base, Prisma client, errors, CORS |
| 15  | 03-schema.md | All Prisma models and relations |
| 20  | 04-admin-auth.md | Single admin login |
| 25  | 05-genres-moods-seed.md | Predefined genres, moods, seed |
| 30  | 06-artist.md | Artist CRUD + Artist Manage hub |
| 35  | 07-musicbrainz-service.md | MusicBrainz client + cover art |
| 45  | 08-album.md | Album CRUD + import |
| 60  | 09-song.md | Song CRUD + tracklist import |
| 70  | 10-best-moments-verses.md | Best Moments, Favorite Verses |
| 75  | 11-playlist.md | Playlists, Spotify ID |
| 80  | 12-public-site.md | Public React pages + public API |
| 85  | 13-search-discovery.md | Search, filters, pagination |
| 92  | 14-hardening.md | Validation, security, tests |
| 96  | 15-deploy.md | Cloudflare, AWS/Azure, Neon, CI |
| 100 | 16-final-release.md | README, demo data, last commit |

## Rules for the whole project
- No global "manage all albums/songs" pages. Everything hangs off Artist Manage.
- Add/Edit forms are separate pages, one shared form component each.
- No primary genre. Multiple genres everywhere.
- MusicBrainz fills forms, it never saves directly. Cover is never mandatory.
- Admin API (/api/admin/*) and public API (/api/public/*) live in separate files.
- Follow StyleGuide.md for all data entered.

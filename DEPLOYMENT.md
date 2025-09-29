# Deploying to Vercel

## 1) Environment Variables
Set in Vercel → Project → Settings → Environment Variables:
- `JWT_SECRET` – strong random string
- `DB_HOST` – MySQL host
- `DB_USER` – MySQL user
- `DB_PASSWORD` – MySQL password
- `DB_NAME` – MySQL database name
- `DB_PORT` – MySQL port (e.g. `3306`)

Local only (optional):
- `BLOB_READ_WRITE_TOKEN` – for local uploads with Vercel Blob (create in Vercel → Storage → Blob)

## 2) File Uploads
- Uploads use Vercel Blob storage.
- Endpoints:
  - `POST /api/upload` – single file (FormData key: `file`)
  - `POST /api/uploads` – multiple files (FormData key: `files`)
- Responses return absolute public URLs.
- Legacy `/uploads/*` still works for existing assets via rewrite in `next.config.mjs`.

## 3) Database
- Uses `mysql2/promise` with env vars above.
- Use a cloud MySQL (PlanetScale, Aiven, Railway, etc.) reachable from Vercel.

## 4) Build & Runtime
- Next.js 14 App Router.
- `images.unoptimized = true` in `next.config.mjs`.
- API routes run on Node.js runtime.

## 5) Local Development
- Create `.env` with variables above (include `BLOB_READ_WRITE_TOKEN`).
- Install and run:
```bash
npm i
npm run dev
```

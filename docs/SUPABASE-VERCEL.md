# Deploy Nexis with Supabase + Vercel

Step-by-step guide to move from local SQLite to Supabase PostgreSQL and deploy on Vercel.

---

## Part 1 — Create a Supabase project

### 1. Sign up

1. Go to [https://supabase.com](https://supabase.com)
2. Sign in with GitHub (recommended)

### 2. New project

1. Click **New project**
2. Choose your **organization**
3. **Name:** `nexis` (or any name)
4. **Database password:** generate a strong password and **save it** (you need it for connection strings)
5. **Region:** pick one close to your users (e.g. Southeast Asia if available)
6. Click **Create new project** and wait until the project is ready (~2 minutes)

### 3. Get connection strings

1. Open your project in the Supabase dashboard
2. Go to **Project Settings** (gear icon) → **Database**
3. Scroll to **Connection string** → choose **URI**
4. Copy two URLs:

| Variable | Supabase tab / mode | Port | Used for |
|----------|---------------------|------|----------|
| `DATABASE_URL` | **Transaction** pooler | `6543` | App runtime, Vercel, Server Actions |
| `DIRECT_URL` | **Session** pooler or **Direct** | `5432` | `prisma db push`, migrations, seed |

Replace `[YOUR-PASSWORD]` in the URI with your database password.

Example shape (yours will differ):

```env
DATABASE_URL="postgresql://postgres.xxxxx:YOUR_PASSWORD@aws-0-ap-southeast-1.pooler.supabase.com:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres.xxxxx:YOUR_PASSWORD@aws-0-ap-southeast-1.pooler.supabase.com:5432/postgres"
```

> **Important:** For Prisma on Vercel you need **both** `DATABASE_URL` (pooled) and `DIRECT_URL` (direct). The repo `schema.prisma` is already configured for this.

---

## Part 2 — Configure the app locally

### 4. Clone / open the project

```bash
cd c:\Users\DELL\Desktop\Nexis
npm install
```

### 5. Create `.env`

Copy the example file and fill in your Supabase values:

```bash
copy .env.example .env
```

Edit `.env`:

```env
DATABASE_URL="postgresql://postgres.xxxxx:YOUR_PASSWORD@....pooler.supabase.com:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres.xxxxx:YOUR_PASSWORD@....pooler.supabase.com:5432/postgres"
JWT_SECRET="your-long-random-secret-at-least-32-chars"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

Generate a strong `JWT_SECRET` (never use the dev default in production).

### 6. Push the schema to Supabase

This creates all tables in your Supabase database:

```bash
npx prisma db push
```

You should see: **Your database is now in sync with your Prisma schema.**

Optional: open **Supabase → Table Editor** and confirm tables like `User`, `Product`, `Order`, etc.

### 7. Seed demo data

```bash
npm run db:seed
```

Test accounts:

| Role | Email | Password |
|------|-------|----------|
| Admin | `admin@nexis.com` | `admin123` |
| User | `user@nexis.com` | `user123` |

### 8. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000), log in, and try cart / checkout.

---

## Part 3 — Deploy to Vercel

### 9. Push code to GitHub

If the repo is not on GitHub yet:

```bash
git init
git add .
git commit -m "Prepare Supabase PostgreSQL for deployment"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/nexis.git
git push -u origin main
```

### 10. Import project in Vercel

1. Go to [https://vercel.com](https://vercel.com) → **Add New** → **Project**
2. Import your **GitHub** repository
3. **Root Directory:** project root (where `package.json` is)
4. **Framework Preset:** Next.js (auto-detected)
5. **Build Command:** `npm run build` (default is fine — runs `prisma generate` via `postinstall` + build script)

### 11. Add environment variables in Vercel

In the import screen (or **Settings → Environment Variables**), add:

| Name | Value | Environments |
|------|--------|----------------|
| `DATABASE_URL` | Same Transaction pooler URI from Supabase | Production, Preview, Development |
| `DIRECT_URL` | Same direct / Session URI from Supabase | Production, Preview, Development |
| `JWT_SECRET` | Long random secret (new one for production) | Production, Preview |
| `NEXT_PUBLIC_SITE_URL` | `https://YOUR-PROJECT.vercel.app` (update after first deploy) | Production |

Do **not** commit `.env` to Git.

### 12. Deploy

1. Click **Deploy**
2. Wait for the build to finish
3. Copy your production URL (e.g. `https://nexis-xxx.vercel.app`)
4. Update `NEXT_PUBLIC_SITE_URL` in Vercel to that URL and **redeploy** once

### 13. Seed production database (one time)

Your Vercel app does **not** run seed on every deploy. Seed production from your machine:

1. Temporarily use production URLs in a local `.env.production.local` **or** export vars in the terminal
2. Run:

```bash
npx prisma db push
npm run db:seed
```

Only run seed once on production unless you intend to reset demo data.

> Safer alternative: run seed only against production `DATABASE_URL` from a secure machine, then remove the file.

---

## Part 4 — Verify production

1. Open your Vercel URL
2. Click **Login** → sign in with `user@nexis.com` / `user123`
3. Browse products, add to cart, checkout
4. Admin: `admin@nexis.com` / `admin123` → `/admin`

---

## Troubleshooting

### Build fails on Prisma

- Ensure `postinstall` runs: `prisma generate` is in `package.json`
- Check `DATABASE_URL` and `DIRECT_URL` are set in Vercel

### “Can’t reach database” / timeout on Vercel

- Use the **Transaction** pooler (`6543`) for `DATABASE_URL`
- Add `?pgbouncer=true` to the pooled URL if missing
- In Supabase: **Database → Network** — allow connections (default allows all; restrict only if you changed settings)

### Login works locally but not on Vercel

- `JWT_SECRET` must be set on Vercel
- `NEXT_PUBLIC_SITE_URL` should match your Vercel domain

### Empty products / tables missing

- Run `npx prisma db push` against the **same** `DATABASE_URL` / `DIRECT_URL` as production
- Run `npm run db:seed` once

### Prisma migrate vs db push

- **First setup / hobby projects:** `prisma db push` is enough
- **Team / production with history:** use `npx prisma migrate dev` locally, then `npx prisma migrate deploy` in CI

---

## What changed in this repo

- `prisma/schema.prisma` → `postgresql` with `directUrl`
- `package.json` → `postinstall` + `build` run `prisma generate`
- `.env.example` → Supabase variable template

Local SQLite (`prisma/dev.db`) is no longer used after you switch `.env` to Supabase.

# Divine Reconciliation Faith MIN. Website

Full church website with backend for drfm.us.ci. Clean routes (no .html): `/`, `/about`, `/programs`, `/programs/[slug]`, `/sunday-school`, `/sunday-school/2026`, `/sunday-school/2026/[lesson]`, `/sunday-school/2027`, `/biography`, `/messages`, `/announcements`, `/visit`, `/admin`.

## Stack
Next.js (App Router) on Render + MongoDB Atlas (database `drfm`).
Collections: `content` (programs/lessons/messages/announcements/biography), `editions` (Sunday School years), `admins`, `logs` (activity).
Image uploads are stored as compressed data URLs in MongoDB with a ~2.5MB limit (no extra storage service needed).

## Environment variables (set in Render, never commit)
See `.env.example` for variable names only. Real values go ONLY in Render → Environment (or a local `.env`, which is gitignored). Never commit a real `.env`, admin password, session secret, or MongoDB URI to GitHub — anyone with repo access could read them.
- `MONGODB_URI` — Atlas connection string for app user `drfm_app` (readWrite@drfm). Reset the app user password in Atlas and paste the full URI into Render env.
- `MONGODB_DB=drfm`
- `ADMIN_USERNAME` — first admin username (seeded into `admins` with scrypt hash on first login)
- `ADMIN_PASSWORD` — first admin password
- `SESSION_SECRET` — long random string

Without `MONGODB_URI` the public site still renders with seed/empty states; admin publishing requires the database.

## Admin
Private login at `/admin`: upload program flyers, Sunday School editions/lessons, messages, announcements, biography; edit/delete; activity logs show who/what/when.

## Deploy on Render (Dev deploys himself)
1. Render Dashboard → New → Web Service → connect GitHub repo `Giftfx-ship/Divine-Reconciliation-Faith-Ministry-`.
2. Runtime: Node. Build command: `npm install && npm run build`. Start command: `npm start`.
   (Or use the included `render.yaml` Blueprint.)
3. Add environment variables in Render (never commit secrets):
   - `MONGODB_URI` — reset `drfm_app` password in MongoDB Atlas, then paste:
     `mongodb+srv://drfm_app:<password>@drfm.lgc95da.mongodb.net/drfm?retryWrites=true&w=majority`
   - `MONGODB_DB=drfm`
   - `ADMIN_USERNAME` — pastor/admin username you choose
   - `ADMIN_PASSWORD` — strong admin password you choose (seeded hashed on first login)
   - `SESSION_SECRET` — long random string (Render Blueprint can generate it)
4. Deploy, open the Render URL, log in at `/admin`, upload programs/lessons.
5. Custom domain later: add `drfm.us.ci` in Render → Settings → Custom Domains, then add the DNS records Render shows at DNSHE.

## Content still to come from Dev
- Sunday School 2026: all 19 lessons transcribed from the manual images into `data/sunday-school-2026.json` (parts in `data/parts/`). They show on the site even without MongoDB (seed fallback in `lib/db.js`); in `/admin`, use "Import Sunday School 2026 lessons" to copy them into MongoDB for editing. 2027 shows coming-soon until lessons are added in admin.
- Biography: Dev will send bio text + photo for the late Geo later. Respectful "coming soon" placeholder for now.

# Dashboard Deployment Guide

## Status: Ready for Deployment ✅

Backend + Frontend are running locally and ready to ship.

### Local Testing

**Backend running on:** `http://localhost:3000`
- API endpoints active
- SQLite database synced
- Health check: `http://localhost:3000/health`

**Frontend running on:** `http://localhost:5173`
- Vite dev server
- Connected to backend API
- Hot reload enabled

## Deploying to Production

### Option 1: Railway (Recommended for simplicity)

#### Backend to Railway

1. Push repo to GitHub (if not already done)
2. Go to railway.app
3. Click "New Project" → "Deploy from GitHub"
4. Connect your repo
5. Railway will auto-detect `package.json` and start building
6. Add environment variables:
   ```
   DATABASE_URL=postgresql://...  # From Supabase
   NODE_ENV=production
   NOTION_TOKEN=(your token)
   ```
7. Deploy button — done

Railway provides free-tier PostgreSQL. Upgrade if needed.

#### Frontend to Vercel

1. Go to vercel.com
2. Click "New Project" → Import GitHub repo
3. Framework: Vite
4. Build Command: `npm run build`
5. Environment variables:
   ```
   VITE_API_URL=https://your-backend.railway.app
   ```
6. Deploy — live in 30 seconds

### Option 2: Render + Vercel

Similar to Railway but Render requires slight config:

**render.json** in project root:
```json
{
  "buildCommand": "npm install && npx prisma migrate deploy",
  "startCommand": "npm start"
}
```

Then follow same Render + Vercel flow.

### Option 3: DIY (Advanced)

- Backend: AWS EC2, DigitalOcean, Linode (VPS)
- Frontend: Netlify, GitHub Pages
- Database: Managed PostgreSQL (AWS RDS, DigitalOcean, Heroku)

---

## Database: From SQLite to PostgreSQL

### Local Development (SQLite)
Already set up. Uses `file:./dev.db` in `.env`.

### Production (PostgreSQL via Supabase)

1. Create free Supabase account (supabase.com)
2. Create new project
3. Copy connection string from "Connect" button
4. Update backend `.env`:
   ```
   DATABASE_URL=postgresql://user:password@host:port/dbname
   ```
5. Run migrations:
   ```bash
   cd backend
   npx prisma migrate deploy
   ```

---

## Pre-Deployment Checklist

### Backend
- [ ] `.env` has correct database URL
- [ ] `NODE_ENV=production`
- [ ] All migrations run: `npx prisma migrate deploy`
- [ ] No console.logs in production code
- [ ] CORS configured for your frontend domain

### Frontend
- [ ] `VITE_API_URL` points to production backend
- [ ] Build works locally: `npm run build`
- [ ] No hardcoded localhost URLs
- [ ] Environment variables set in deployment platform

### Security
- [ ] Database credentials in env vars (never in code)
- [ ] HTTPS enabled (automatic on Railway/Vercel)
- [ ] API rate limiting added (optional but recommended)
- [ ] No sensitive data in git (check .gitignore)

---

## Post-Deployment

### Smoke Tests
1. Visit your frontend URL
2. Dashboard homepage should load
3. API health check: `https://your-backend/health`
4. Test creating a client via API

### Monitoring
- Railway: Built-in logs + monitoring
- Vercel: Analytics dashboard
- Add error tracking: Sentry (optional)

### Next Steps
1. Migrate Notion data: `npx ts-node src/migrate-notion.ts`
2. Add team members
3. Configure integrations (Meta Ads, Frame.io, etc.)

---

## Rollback

If something breaks:

**Railway:** Click "Rollback Deployment" on dashboard
**Vercel:** Click "Deployments" → select previous version → "Promote"

---

## Cost Breakdown (Production)

| Service | Cost | Why |
|---------|------|-----|
| Supabase PostgreSQL | Free-$25/mo | Generous free tier |
| Railway Backend | Free-$10/mo | First 10GB/month free, then $0.25/GB |
| Vercel Frontend | Free | Always free for static sites |
| **Total** | **~$15/mo** | Scales with usage, not fixed cost |

Compared to Notion Pro ($120/mo), you save $105/month.

---

## Support

Stuck? Check:
1. `railway logs` or `vercel logs` to see errors
2. Environment variables are set correctly
3. Database connection string is valid
4. Frontend can reach backend (check CORS)
5. Migrations ran successfully


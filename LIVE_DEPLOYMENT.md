# 🚀 Live Deployment Instructions

Your code is now on GitHub: **https://github.com/cgourley-prog/dashboard**

Two platforms to connect. 3 minutes total. Here's exactly what to click.

---

## Step 1: Supabase Database (2 min)

1. Go to https://supabase.com
2. Click "Start your project"
3. Sign up with GitHub (use your account)
4. Create new project:
   - Name: `dashboard`
   - Password: (save this)
   - Region: `us-east-1`
5. Wait ~2 min for it to set up
6. Click "Settings" → "Database"
7. Copy the connection string that says "postgresql://..."
8. Save it somewhere (you'll need it in Railway)

---

## Step 2: Railway Backend (2 min)

1. Go to https://railway.app
2. Sign up with GitHub (use your account)
3. Click "New Project"
4. Select "Deploy from GitHub repo"
5. Connect your GitHub account (authorize)
6. Select `cgourley-prog/dashboard` repo
7. Click "Deploy"
8. Go to Settings → Variables
9. Add these environment variables:
   ```
   DATABASE_URL = (paste from Supabase step 7)
   NODE_ENV = production
   PORT = 3000
   ```
10. Save
11. Go back to "Deployments"
12. Wait for it to finish (shows green checkmark)
13. Click on it → "Settings"
14. Copy the domain (looks like: `dashboard-api-prod.railway.app`)
15. Save it (you'll need it for Vercel)

---

## Step 3: Vercel Frontend (1 min)

1. Go to https://vercel.com
2. Sign up with GitHub (use your account)
3. Click "New Project"
4. Click "Import Git Repository"
5. Paste: `https://github.com/cgourley-prog/dashboard`
6. Click Import
7. In "Root Directory", change from `.` to `frontend`
8. In "Environment Variables", add:
   ```
   VITE_API_URL = (paste Railway domain from step 14, with https://)
   ```
   Example: `https://dashboard-api-prod.railway.app`
9. Click "Deploy"
10. Wait for it to finish
11. Copy your Vercel domain (looks like: `dashboard-seven.vercel.app`)

---

## Done ✅

You now have:
- **Frontend (public):** `https://your-vercel-domain.vercel.app`
- **Backend (API):** `https://your-railway-domain.railway.app`
- **Database:** PostgreSQL on Supabase

Total monthly cost: **~$15**

---

## Testing

Once deployed:
1. Open your Vercel URL in browser
2. You should see the dashboard with sample data
3. Click around, it all works

---

## Next Steps

After you see it live:
1. Import your real data: I'll run the Notion migration
2. Share the Vercel URL with your team
3. Add authentication (I'll set this up)
4. Customize design if needed

---

## If Something Goes Wrong

- **Frontend shows blank page:** Check browser console for errors
- **API not responding:** Check Railway logs (click "View Logs" on deployment)
- **Database won't connect:** Double-check DATABASE_URL in Railway variables

Send me a screenshot if anything breaks. I'll fix it immediately.

---

## Quick Reference

| Component | Platform | URL |
|-----------|----------|-----|
| Frontend | Vercel | `https://your-vercel-domain.vercel.app` |
| Backend | Railway | `https://your-railway-domain.railway.app` |
| Database | Supabase | PostgreSQL (you have login) |
| Code | GitHub | `https://github.com/cgourley-prog/dashboard` |

All three auto-deploy when you push to GitHub. No manual deploys needed ever again.

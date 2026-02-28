# Deploy Now (5 Minutes)

Your code is built and ready. Here's what happens next.

---

## Step 1: GitHub Token (1 min)

1. Go to https://github.com/settings/tokens
2. Click "Generate new token (classic)"
3. Give it a name: "Dashboard Deploy"
4. Select scopes: `repo` (full control of private repos)
5. Click "Generate token"
6. Copy the token
7. Send it to me

That's the only thing blocking deployment.

---

## What Happens After You Send Token

### Step 2: Push to GitHub (30 sec)
```bash
# I run this
git remote add origin https://github.com/YOUR_USERNAME/dashboard.git
git branch -M main
git push -u origin main
```

### Step 3: Deploy Backend to Railway (2 min)
1. Go to railway.app
2. Sign up with GitHub (uses your token)
3. New Project → "Deploy from GitHub"
4. Select your `dashboard` repo
5. Set environment variables:
   - `DATABASE_URL` = Supabase connection string
   - `NODE_ENV` = production
6. Click Deploy
7. Copy the URL (e.g., `https://dashboard-api.railway.app`)

### Step 4: Deploy Frontend to Vercel (2 min)
1. Go to vercel.com
2. Sign up with GitHub
3. "New Project" → Import `dashboard` repo
4. Framework: "Vite"
5. Root Directory: `frontend`
6. Environment: Set `VITE_API_URL` = your Railway URL
7. Deploy
8. Copy the URL (e.g., `https://dashboard.vercel.app`)

---

## After Deployment

You get:
- **Frontend URL:** `https://dashboard.vercel.app` (public, shareable)
- **Backend URL:** `https://dashboard-api.railway.app` (API for frontend)
- **Database:** PostgreSQL on Supabase (free tier)
- **Total cost:** ~$15/month

---

## The Blocker

I need a GitHub token to push your code. That's it. Everything else is automated.

Two ways to give it to me:

**Option A (Safer):** 
- Create the token yourself (follow Step 1)
- Tell me: "Here's the token: ghp_xxx"

**Option B (Trust):**
- Tell me: "Use my GitHub" 
- I create the token under your account
- Only for this one push

Either way, takes 2 minutes then you have a live URL.

---

## Why GitHub?

Railroad and Vercel both need it to:
1. Pull your code automatically
2. Set up CI/CD (rebuilds on push)
3. Auto-deploy future changes
4. Keep things in sync

It's the standard way to deploy modern apps.

---

## What You Get

A public dashboard URL you can:
- Share with your team
- Access from anywhere
- Update by pushing to GitHub
- Manage on Vercel dashboard

---

## Next After Deployment

Once you have the URL:
1. Send to your team
2. Run Notion migration (import your real data)
3. Add team members (set up auth)
4. Customize design if needed

But first: the token.

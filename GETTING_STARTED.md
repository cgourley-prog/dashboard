# Getting Started with Your Dashboard

## Right Now (Local Testing)

Backend and frontend are already running:

**Frontend:** http://localhost:5173
**Backend:** http://localhost:3000

Just open your browser to the frontend URL.

---

## What You're Seeing

- Empty dashboard (no data yet)
- Navigation sidebar (skeleton for future pages)
- API is ready to receive data
- Database is SQLite locally (auto-created, zero setup)

---

## Next Step: Get Data In

### Option A: Manual Entry (5 min)
Create a test client via API:

```bash
curl -X POST http://localhost:3000/api/clients \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Client",
    "email": "test@example.com",
    "ltv": 50000,
    "status": "ACTIVE"
  }'
```

Refresh your dashboard — new client appears.

### Option B: Migrate from Notion (30 min)
Sync your Notion data into the database:

```bash
cd dashboard/backend
npx ts-node src/migrate-notion.ts
```

This reads from your Notion workspace and imports all:
- Clients
- Projects
- Invoices

Then refresh dashboard — all your data is there.

---

## Deploying to the Internet

When you're ready to go live:

1. Go to railway.app
2. Sign up with GitHub
3. Create new project, connect this repo
4. Add `DATABASE_URL` env var (use Supabase free PostgreSQL)
5. Deploy — backend is live

Then:

1. Go to vercel.com
2. Import same repo
3. Set `VITE_API_URL` to your Railway backend URL
4. Deploy — frontend is live

**Total cost:** ~$15/month (vs $120 for Notion)

Full deployment guide: `DEPLOYMENT.md`

---

## What's Actually Built

| Component | Status | Path |
|-----------|--------|------|
| Backend API | ✅ Running | `dashboard/backend` |
| Frontend UI | ✅ Running | `dashboard/frontend` |
| Database | ✅ Running (SQLite) | `dashboard/backend/dev.db` |
| Migrations | ✅ Ready | `dashboard/backend/prisma` |
| Routes | ✅ Ready | Clients, Projects, Invoices, Campaigns, Team, Content, Dashboard |

---

## File Structure

```
dashboard/
├── backend/
│   ├── src/
│   │   ├── index.ts (server)
│   │   ├── routes/ (API endpoints)
│   │   └── migrate-notion.ts (data migration)
│   ├── prisma/
│   │   ├── schema.prisma (database schema)
│   │   └── migrations/ (auto-generated)
│   └── dev.db (local SQLite database)
├── frontend/
│   ├── src/
│   │   ├── App.tsx
│   │   ├── pages/Dashboard.tsx
│   │   └── components/Sidebar.tsx
│   └── index.html
├── README.md (architecture)
├── DEPLOYMENT.md (how to ship it)
└── DASHBOARD_SCOPE.md (original requirements)
```

---

## Common Tasks

### Add a new field to Client
1. Edit `backend/prisma/schema.prisma`
2. Run: `cd backend && npx prisma migrate dev --name add_field_name`
3. Update `backend/src/routes/clients.ts` to handle new field
4. Done

### Create a new API endpoint
1. Create `backend/src/routes/myroute.ts`
2. Add to `backend/src/index.ts`: `app.use("/api/myroute", myRouteRoutes)`
3. Test: `curl http://localhost:3000/api/myroute`

### Build for production
```bash
cd frontend && npm run build
cd backend && npm run build
```

---

## Troubleshooting

**Frontend shows "Cannot reach API"**
- Backend might have crashed. Run `cd backend && npm run dev` again
- Check that `VITE_API_URL` in `.env` is correct

**Dashboard is empty**
- Data hasn't been imported yet. Run Notion migration or manually add test data.

**Database errors**
- SQLite file might be corrupted. Delete `backend/dev.db` and run `npx prisma migrate dev` again

**Port already in use**
- Backend: Kill process on 3000: `lsof -ti:3000 | xargs kill -9`
- Frontend: Kill process on 5173: `lsof -ti:5173 | xargs kill -9`

---

## What's Next

After testing locally:

1. **Deploy to production** (see DEPLOYMENT.md)
2. **Migrate Notion data** (run migration script)
3. **Add team members** (create users in the system)
4. **Configure integrations** (Meta Ads, Frame.io, Google Calendar)
5. **Customize dashboard** (add charts, filters, etc.)

---

## Questions?

All documentation is in this folder:
- `README.md` — Full architecture
- `DEPLOYMENT.md` — How to ship
- `DASHBOARD_SCOPE.md` — Original requirements
- `DASHBOARD_BUILD_SUMMARY.md` — What was built and why

You own the code. Full source control. No vendor lock-in.

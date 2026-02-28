# Specmotions Dashboard & CRM

A custom business operations dashboard built for Specmotions agency. Replaces/improves Notion with a dedicated React frontend + PostgreSQL backend.

## Project Structure

```
dashboard/
├── backend/          # Node.js + Express + Prisma
│   ├── src/
│   │   ├── index.ts
│   │   └── routes/   # API endpoints
│   ├── prisma/
│   │   └── schema.prisma
│   └── package.json
└── frontend/         # React + TypeScript + Tailwind
    ├── src/
    │   ├── pages/    # Dashboard views
    │   ├── components/
    │   └── App.tsx
    └── package.json
```

## Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 14+ (or use Supabase)
- npm/yarn

### Backend Setup

```bash
cd dashboard/backend
npm install
cp .env.example .env
# Edit .env with your DATABASE_URL
npx prisma generate
npx prisma db push    # Create tables
npm run dev
```

### Frontend Setup

```bash
cd dashboard/frontend
npm install
cp .env.example .env
# Edit .env with your VITE_API_URL (http://localhost:3000)
npm run dev
```

Visit `http://localhost:5173`

---

## Data Model

### Core Entities

**Client**
- LTV, lifetime spend, project count
- Billing info, payment terms
- Last contact, next touchpoint

**Project**
- Status (Ideation → Scheduled)
- Budget, actual spend, margin
- Team assignments, Frame.io links
- Deliverables

**Content**
- Platform, views, engagement metrics
- Watch time, estimated reach
- Creator (Collin UGC vs client)

**Invoice**
- Client, project, amount
- Status (Draft → Paid/Overdue)
- Billing cycle tracking

**Campaign** (Ad campaigns)
- Platform (Meta, TikTok, Google)
- Spend, ROAS, conversions
- Cost per result

**Team**
- Members, roles, workload
- Project assignments
- Hourly/salary rates

---

## API Endpoints

### Clients
- `GET /api/clients` — List all
- `GET /api/clients/:id` — Details + projects
- `POST /api/clients` — Create
- `PUT /api/clients/:id` — Update

### Projects
- `GET /api/projects` — List (ordered by deadline)
- `GET /api/projects/status/:status` — Filter by kanban status
- `GET /api/projects/:id` — Details
- `POST /api/projects` — Create
- `PUT /api/projects/:id` — Update

### Content, Invoices, Campaigns, Team
- Same CRUD pattern

### Dashboard
- `GET /api/dashboard/overview` — Main metrics (revenue, projects, top clients, etc.)

---

## Migration from Notion

### Step 1: Export Notion Data

1. In Notion, export each database as CSV:
   - Clients
   - Content Flow (→ Projects + Content)
   - Tasks (→ backlog)
   - Invoices
   - Campaigns

2. Place CSVs in `backend/scripts/imports/`

### Step 2: Run Migration Script

```bash
cd backend
npx ts-node scripts/migrate-notion.ts
```

This will:
- Parse CSV files
- Transform data to match schema
- Insert into PostgreSQL
- Create audit log

### Step 3: Verify & Decommission

1. Check `/api/dashboard/overview` — metrics should match
2. Verify all clients, projects in database
3. Keep Notion as backup for 1 week
4. Decommission old views

---

## Features (MVP)

### ✅ Implemented
- [x] Data schema (PostgreSQL)
- [x] Basic API (CRUD for all entities)
- [x] Dashboard homepage (revenue, projects, top clients)
- [x] Client list with LTV
- [x] Project status tracking
- [x] Sidebar navigation

### 🔄 In Progress
- [ ] Kanban board (drag-drop projects by status)
- [ ] Revenue analytics (charts, trends)
- [ ] Team workload visualization
- [ ] Advanced filtering

### 📋 Backlog (Phase 2)
- [ ] Meta Ads API integration (live campaign data)
- [ ] Frame.io sync (video status)
- [ ] Google Calendar integration
- [ ] Mobile app
- [ ] Automated billing reports
- [ ] Performance recommendations (ML)

---

## Deployment

### Backend
**Option 1: Railway**
1. Connect GitHub repo
2. Set `DATABASE_URL` env var
3. Deploy

**Option 2: Render**
Similar process, good PostgreSQL support

### Frontend
**Vercel (Recommended)**
1. Import repo
2. Set `VITE_API_URL` env var
3. Deploy

### Database
**Supabase (Free tier)**
- PostgreSQL hosted
- Real-time subscriptions
- Auth built-in

---

## Development

### Add a New Field to Client

1. Edit `prisma/schema.prisma`
   ```prisma
   model Client {
     // ... existing fields
     newField String?
   }
   ```

2. Create migration
   ```bash
   npx prisma migrate dev --name add_new_field
   ```

3. Add to API route in `src/routes/clients.ts`

4. Update frontend component

### Adding a New Route

1. Create `src/routes/myroute.ts`
2. Add to `src/index.ts`: `app.use("/api/myroute", myRouteRoutes)`
3. Test with `curl http://localhost:3000/api/myroute`

---

## Cost Breakdown

| Service | Cost | Notes |
|---------|------|-------|
| Supabase (PostgreSQL) | Free-$25/mo | Generous free tier |
| Railway/Render | $5-10/mo | Backend hosting |
| Vercel | Free | Frontend hosting |
| **Total** | **~$15/mo** | vs $120/mo for Notion Pro |

---

## Next Steps

1. Set up PostgreSQL (Supabase)
2. Run backend locally: `npm run dev`
3. Run frontend locally: `npm run dev`
4. Test API: `curl http://localhost:3000/api/clients`
5. Migrate Notion data
6. Deploy backend + frontend
7. Add team members, configure integrations

---

## Questions?

Check DASHBOARD_SCOPE.md for full requirements.


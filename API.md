# API Documentation

Base URL: `http://localhost:3000/api` (or your production backend URL)

## Health Check

**GET** `/health`

Check if the API is running.

```bash
curl http://localhost:3000/health
```

Response:
```json
{
  "status": "ok",
  "timestamp": "2026-02-28T19:58:54.378Z"
}
```

---

## Clients

### List All Clients

**GET** `/api/clients`

Returns all clients sorted by LTV (highest first).

```bash
curl http://localhost:3000/api/clients
```

Response:
```json
[
  {
    "id": "cuid123",
    "name": "Dolphin Pools",
    "email": "contact@dolphinpools.com",
    "phone": "+1-602-555-0001",
    "website": "dolphinpools.com",
    "status": "ACTIVE",
    "ltv": 45000,
    "lifetimeSpend": 45000,
    "ytdSpend": 12000,
    "totalProjects": 6,
    "lastContactDate": null,
    "nextTouchpoint": null,
    "createdAt": "2026-02-28T19:58:00.000Z"
  }
]
```

### Get Single Client

**GET** `/api/clients/:id`

Get a specific client with all related projects and invoices.

### Create Client

**POST** `/api/clients`

Create a new client.

```bash
curl -X POST http://localhost:3000/api/clients \
  -H "Content-Type: application/json" \
  -d '{
    "name": "New Client",
    "email": "client@example.com",
    "phone": "+1-602-555-0001",
    "status": "ACTIVE",
    "ltv": 0
  }'
```

### Update Client

**PUT** `/api/clients/:id`

Update client information.

```bash
curl -X PUT http://localhost:3000/api/clients/cuid123 \
  -H "Content-Type: application/json" \
  -d '{
    "ltv": 50000,
    "status": "ACTIVE"
  }'
```

### Delete Client

**DELETE** `/api/clients/:id`

Delete a client (cascades to projects and invoices).

---

## Projects

### List All Projects

**GET** `/api/projects`

Returns all projects ordered by deadline.

### Filter by Status

**GET** `/api/projects/status/:status`

Filter projects by kanban status.

Status options:
- `IDEATION`
- `SCRIPTING`
- `READY_TO_FILM`
- `EDIT_REQUESTED`
- `IN_PROGRESS`
- `CLIENT_REVIEW`
- `APPROVED`
- `SCHEDULED`
- `DISCARDED`

```bash
curl http://localhost:3000/api/projects/status/IN_PROGRESS
```

### Get Single Project

**GET** `/api/projects/:id`

Get project details with content, team assignments, and invoices.

### Create Project

**POST** `/api/projects`

```bash
curl -X POST http://localhost:3000/api/projects \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Summer Campaign",
    "clientId": "cuid123",
    "status": "IDEATION",
    "budget": 5000,
    "deadline": "2026-03-15T00:00:00Z"
  }'
```

### Update Project

**PUT** `/api/projects/:id`

Update project status, budget, deadline, etc.

```bash
curl -X PUT http://localhost:3000/api/projects/proj-1 \
  -H "Content-Type: application/json" \
  -d '{
    "status": "IN_PROGRESS",
    "actualSpend": 2500
  }'
```

---

## Invoices

### List All Invoices

**GET** `/api/invoices`

Returns all invoices ordered by due date.

### Create Invoice

**POST** `/api/invoices`

```bash
curl -X POST http://localhost:3000/api/invoices \
  -H "Content-Type: application/json" \
  -d '{
    "invoiceNumber": "INV-001",
    "clientId": "cuid123",
    "projectId": "proj-1",
    "amount": 5000,
    "dueDate": "2026-03-30T00:00:00Z"
  }'
```

### Update Invoice Status

**PUT** `/api/invoices/:id`

```bash
curl -X PUT http://localhost:3000/api/invoices/inv-1 \
  -H "Content-Type: application/json" \
  -d '{
    "status": "PAID",
    "paidDate": "2026-02-28T00:00:00Z"
  }'
```

---

## Content

### List All Content

**GET** `/api/content`

Returns all videos/content ordered by upload date.

### Create Content

**POST** `/api/content`

```bash
curl -X POST http://localhost:3000/api/content \
  -H "Content-Type: application/json" \
  -d '{
    "projectId": "proj-1",
    "title": "Summer Pool Video",
    "platform": "TikTok",
    "views": 15400,
    "likes": 1240,
    "comments": 120,
    "shares": 340
  }'
```

### Update Content Metrics

**PUT** `/api/content/:id`

Update views, engagement, etc.

---

## Campaigns

### List All Campaigns

**GET** `/api/campaigns`

Returns all ad campaigns ordered by ROAS.

### Create Campaign

**POST** `/api/campaigns`

```bash
curl -X POST http://localhost:3000/api/campaigns \
  -H "Content-Type: application/json" \
  -d '{
    "clientId": "cuid123",
    "name": "Summer Meta Campaign",
    "platform": "Meta",
    "startDate": "2026-02-01T00:00:00Z",
    "spend": 2500,
    "impressions": 125000,
    "conversions": 18,
    "roas": 8.5
  }'
```

---

## Team

### List All Team Members

**GET** `/api/team`

Returns all team members with their workload.

### Create Team Member

**POST** `/api/team`

```bash
curl -X POST http://localhost:3000/api/team \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "role": "Editor",
    "hourlyRate": 50
  }'
```

---

## Dashboard

### Overview Metrics

**GET** `/api/dashboard/overview`

Get all key metrics in one call.

Response includes:
- Monthly revenue (paid + invoiced)
- Active project count
- At-risk projects (deadline < 7 days)
- Top 5 clients by LTV
- Team workload distribution
- Top 5 campaigns by ROAS

```bash
curl http://localhost:3000/api/dashboard/overview
```

Response:
```json
{
  "revenue": {
    "thisMonthPaid": 5000,
    "thisMonthInvoiced": 8000
  },
  "projects": {
    "active": 5,
    "atRisk": 2,
    "atRiskList": [...]
  },
  "topClients": [...],
  "teamWorkload": [...],
  "topCampaigns": [...]
}
```

---

## Error Responses

All errors follow this format:

```json
{
  "error": "Error message",
  "field": "optional_field_name"
}
```

### Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad request (validation error) |
| 404 | Not found |
| 409 | Conflict (duplicate entry) |
| 500 | Server error |

### Common Errors

**Duplicate Client Name**
```json
{
  "error": "Duplicate entry",
  "field": "name"
}
```

**Missing Required Field**
```json
{
  "error": "Unknown field on Client: invalid_field"
}
```

---

## Notes

- All timestamps are ISO 8601 format
- IDs are CUID format
- Dates for financial metrics use start-of-month
- Deleted records cascade (e.g., deleting a client deletes its projects)
- All endpoints return 404 if resource not found
- No authentication required (MVP — will be added before production)

---

## Development

Run the server in watch mode:
```bash
npm run dev
```

Seed with sample data:
```bash
npm run seed
```

Generate Prisma Client:
```bash
npx prisma generate
```

---

## Example Workflow: Create a Full Project

```bash
# 1. Create client
CLIENT=$(curl -X POST http://localhost:3000/api/clients \
  -H "Content-Type: application/json" \
  -d '{"name":"New Agency"}' | jq -r '.id')

# 2. Create project
PROJECT=$(curl -X POST http://localhost:3000/api/projects \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"Video\",\"clientId\":\"$CLIENT\",\"budget\":5000}" | jq -r '.id')

# 3. Add content
curl -X POST http://localhost:3000/api/content \
  -H "Content-Type: application/json" \
  -d "{\"projectId\":\"$PROJECT\",\"title\":\"Video\",\"platform\":\"TikTok\",\"views\":1000}"

# 4. Create invoice
curl -X POST http://localhost:3000/api/invoices \
  -H "Content-Type: application/json" \
  -d "{\"invoiceNumber\":\"INV-001\",\"clientId\":\"$CLIENT\",\"projectId\":\"$PROJECT\",\"amount\":5000,\"dueDate\":\"2026-03-30T00:00:00Z\"}"

# 5. Check dashboard
curl http://localhost:3000/api/dashboard/overview | jq
```


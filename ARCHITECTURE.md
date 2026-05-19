# GRADMAZE – Training Institute Management System

## Architecture Overview

```
gradmaze project/
├── client/                 # React + Vite + Tailwind (root src/)
│   ├── src/
│   │   ├── components/     # Reusable UI
│   │   ├── context/        # AuthContext (JWT)
│   │   ├── layouts/        # DashboardLayout
│   │   ├── lib/api.ts      # Axios API client
│   │   ├── pages/          # Route pages by role
│   │   └── types/
│   └── vite.config.ts      # Proxy → :5000
│
└── server/                 # Node + Express (MVC)
    └── src/
        ├── config/         # MongoDB
        ├── models/         # 16 Mongoose collections
        ├── controllers/    # Business logic
        ├── routes/         # REST API
        ├── middleware/     # auth, upload, errors
        └── utils/
```

## MongoDB Collections

| Collection | Model | Purpose |
|------------|-------|---------|
| users | User | Auth, RBAC (super_admin, admin, trainer, student) |
| students | Student | Admissions, profile, documents |
| courses | Course | Course catalog & fees |
| batches | Batch | Schedules, trainer assignment |
| fees | Fee | Fee records, installments |
| payments | Payment | Payment history, receipts |
| sessions | Session | Training sessions |
| attendance | Attendance | Session-wise marks |
| modules | Module | Course content |
| progress | Progress | Student module completion |
| challenges | Challenge | Coding challenges |
| submissions | Submission | Student submissions |
| certificates | Certificate | PDF + QR verification |
| notifications | Notification | In-app alerts |
| enquiries | Enquiry | Lead management |
| placements | Placement | Job/internship tracking |

## API Endpoints

| Prefix | Access |
|--------|--------|
| `/api/auth` | login, me, register (admin) |
| `/api/students` | CRUD admissions |
| `/api/courses` | Course management |
| `/api/batches` | Batch management |
| `/api/fees` | Fees & payments |
| `/api/attendance` | Sessions & marking |
| `/api/modules` | Modules & progress |
| `/api/challenges` | Challenges & submissions |
| `/api/certificates` | Issue, verify (public) |
| `/api/notifications` | User notifications |
| `/api/enquiries` | Leads (public create) |
| `/api/placements` | Placement tracking |
| `/api/reports` | Dashboard analytics |

## Authentication Flow

1. `POST /api/auth/login` → JWT + user object
2. Client stores token in `localStorage` (`gradmaze_token`)
3. Axios interceptor adds `Authorization: Bearer`
4. `ProtectedRoute` checks role for dashboard access

## Setup

```bash
# 1. MongoDB running locally
# 2. Server
cd server
cp .env.example .env
npm install
npm run seed
npm run dev

# 3. Client (new terminal)
cd "D:\gradmaze project"
npm install
npm run dev

# Or both:
npm run dev:all
```

## Default Users (after seed)

| Email | Password | Role |
|-------|----------|------|
| super@gradmaze.com | admin123 | Super Admin |
| admin@gradmaze.com | admin123 | Admin |
| trainer@gradmaze.com | admin123 | Trainer |
| student@gradmaze.com | admin123 | Student |

## Deployment Notes

- Set `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL` in production
- Use Cloudinary env vars for cloud uploads
- Build client: `npm run build` → serve `dist/` via nginx or static host
- Run server with PM2 on port 5000

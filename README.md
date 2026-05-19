# GRADMAZE – Training Institute Management System

Full-stack **MERN** application for managing a training institute: admissions, courses, batches, fees, attendance, modules, coding challenges, certificates (PDF + QR), placements, and enquiries.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, Vite, TypeScript, Tailwind CSS, Framer Motion |
| Backend | Node.js, Express.js (MVC) |
| Database | MongoDB, Mongoose |
| Auth | JWT + bcrypt |
| Files | Multer (local) / Cloudinary (optional) |
| PDF / QR | PDFKit + qrcode |

## Quick Start

### Prerequisites

- Node.js 18+
- MongoDB running locally

### 1. Backend

```powershell
cd "D:\gradmaze project\server"
copy .env.example .env
npm install
npm run seed
npm run dev
```

API: **http://localhost:5000/api/health**

### 2. Frontend

```powershell
cd "D:\gradmaze project"
npm install
npm run dev
```

App: **http://localhost:5173**

### Run both (from project root)

```powershell
cd "D:\gradmaze project"
npm run dev:all
```

## Demo logins (after `npm run seed`)

| Email | Password | Role |
|-------|----------|------|
| super@gradmaze.com | admin123 | Super Admin |
| admin@gradmaze.com | admin123 | Admin |
| trainer@gradmaze.com | admin123 | Trainer |
| student@gradmaze.com | admin123 | Student |

## Project structure

```
gradmaze project/
├── src/                 # React client
├── server/src/
│   ├── models/          # 16 MongoDB schemas
│   ├── controllers/
│   ├── routes/
│   └── middleware/
├── ARCHITECTURE.md      # Detailed architecture doc
└── README.md
```

## Key routes

| URL | Description |
|-----|-------------|
| `/` | Landing page |
| `/login` | JWT login |
| `/dashboard/super-admin` | Super Admin analytics |
| `/dashboard/admin` | Admin control center |
| `/dashboard/trainer` | Trainer dashboard |
| `/dashboard/student` | Student portal |
| `/verify/:certificateId` | Public certificate verification |

## API overview

- `POST /api/auth/login`
- `GET/POST /api/students` — admissions
- `GET/POST /api/courses`, `/api/batches`
- `GET/POST /api/fees`, `/api/fees/pay`
- `POST /api/attendance/mark`
- `GET/POST /api/modules`, `/api/challenges`
- `POST /api/certificates/issue`, `GET /api/certificates/verify/:id`
- `GET /api/reports/dashboard`
- `GET/POST /api/enquiries`, `/api/placements`

See **[ARCHITECTURE.md](./ARCHITECTURE.md)** for full details.

## Environment

**Server** (`server/.env`):

```
MONGODB_URI=mongodb://127.0.0.1:27017/gradmaze
JWT_SECRET=your_secret
CLIENT_URL=http://localhost:5173
```

**Client** (optional `.env`):

```
VITE_API_URL=http://localhost:5000/api
```

## Phase 2 (planned)

- React Native app
- Razorpay payments
- WhatsApp notifications
- Cloudinary uploads
- AI analytics

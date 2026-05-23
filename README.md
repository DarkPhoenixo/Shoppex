# Chamunda Consumer Shopee

A production-style full-stack retail web application for an Indian neighbourhood mini supermarket. Customers browse 100+ grocery items, filter and search inventory, order via WhatsApp, and view the store on a map. Admins manage products through a secured dashboard.

## Project structure

```
Shoppex/
├── backend/          # Node.js + Express + MongoDB API
├── frontend/         # React + Vite + Tailwind UI
└── README.md
```

## Tech stack

| Layer    | Technologies |
|----------|--------------|
| Frontend | React, Vite, Tailwind CSS, React Router, Axios, Framer Motion, Lucide, React Leaflet |
| Backend  | Node.js, Express, MongoDB, Mongoose, Zod, JWT, Helmet, CORS |
| Data     | 100 pre-seeded Indian retail products |

## Prerequisites

- **Node.js** 18+
- **MongoDB** (local install or [MongoDB Atlas](https://www.mongodb.com/atlas))

## Quick start

### 1. Backend setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env — set MONGODB_URI and JWT_SECRET
npm run seed
npm run dev
```

API runs at **http://localhost:5000**

### 2. Frontend setup

```bash
cd frontend
npm install
cp .env.example .env
# Edit store details, WhatsApp number, map coordinates
npm run dev
```

App runs at **http://localhost:5173**

## Environment variables

### Backend (`backend/.env`)

| Variable | Description |
|----------|-------------|
| `PORT` | API port (default `5000`) |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret for admin tokens |
| `ADMIN_EMAIL` | Admin login email |
| `ADMIN_PASSWORD` | Admin login password |
| `CLIENT_URL` | Frontend URL for CORS |

### Frontend (`frontend/.env`)

| Variable | Description |
|----------|-------------|
| `VITE_API_URL` | API base URL (`http://localhost:5000/api`) |
| `VITE_WHATSAPP_NUMBER` | WhatsApp number with country code (no `+`) |
| `VITE_STORE_*` | Store name, address, phone, hours |
| `VITE_MAP_LAT` / `VITE_MAP_LNG` | Map coordinates |
| `VITE_GOOGLE_MAPS_URL` | Google Maps directions link |

## API endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/health` | — | Health check |
| GET | `/api/products` | — | List with search, filter, sort |
| GET | `/api/products/:id` | — | Single product |
| GET | `/api/products/featured` | — | Featured products |
| GET | `/api/products/search?q=` | — | Search alias |
| GET | `/api/products/category/:category` | — | By category |
| GET | `/api/products/categories` | — | Category list |
| POST | `/api/products` | Admin | Create product |
| PUT | `/api/products/:id` | Admin | Update product |
| DELETE | `/api/products/:id` | Admin | Delete product |
| POST | `/api/auth/login` | — | Admin login |
| GET | `/api/auth/me` | Admin | Current admin |

### Query parameters for `GET /api/products`

- `q` — search text
- `category` — category name
- `sort` — `name-asc`, `name-desc`, `price-asc`, `price-desc`, `newest`
- `inStock` — `true` / `false`
- `featured` — `true`
- `page`, `limit` — pagination

## Default admin login

From `backend/.env.example`:

- **Email:** `admin@chamundashopee.com`
- **Password:** `Chamunda@2025`

Change these in production.

## Seed data

The catalog includes **exactly 100 products** across 7 categories, defined in:

- `backend/seed/productsData.js` — editable product list
- `backend/seed/seedProducts.js` — seed runner

Re-run anytime:

```bash
cd backend && npm run seed
```

## Features

- Modern responsive storefront UI with animations
- Category browsing, search, sort, in-stock filter
- WhatsApp order links per product
- OpenStreetMap store location (React Leaflet) + Google Maps fallback
- Admin CRUD with JWT auth, validation, toasts, delete confirmation
- Loading skeletons and empty states

## Production build

```bash
# Frontend
cd frontend && npm run build

# Backend
cd backend && npm start
```

Serve `frontend/dist` via Nginx or Vercel/Netlify and point `VITE_API_URL` to your deployed API.

## License

MIT

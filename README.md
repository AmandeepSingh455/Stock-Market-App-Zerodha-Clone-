# StockMarket (Zerodha Clone)

[![React](https://img.shields.io/badge/React-18%20%2F%2019-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-Express%205-339933?logo=node.js&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas%20%2B%20Mongoose-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white)](https://vercel.com/)

A full-stack **MERN educational stock market web application** inspired by Zerodha, organized as a monorepo with a responsive marketing/authentication website (`frontend`), an interactive demo portfolio dashboard (`dashboard`), and a secure Express + MongoDB REST API (`backend`).

> **Live Demo:** [https://stockmarket-demo-three.vercel.app](https://stockmarket-demo-three.vercel.app)

---

## Features Implemented

### Frontend Website (`frontend/`)
- Responsive multi-page landing site built with **React + Vite + Bootstrap 5**:
  - **Home** (Hero, Awards, Stats, Pricing overview, Education, Open Account)
  - **About** (Hero & Team)
  - **Products** (Kite, Console, Coin, Kite Connect API, Varsity, Universe)
  - **Pricing** (Charges overview & brokerage breakdown)
  - **Support** (Support Portal hero & ticket topics)
- Mobile-friendly navigation with collapsible Bootstrap navbar (`navbar-expand-lg`).
- Dynamic navigation bar and landing-page call-to-action buttons that switch between **Login / Signup** and **Dashboard / Open Dashboard / Profile / Logout** based on authentication state.
- Original **Login** and **Signup** pages with inline validation, show/hide password toggle, loading states, and error/success alerts.

### Demo Dashboard (`dashboard/`)
- Protected behind shared JWT authentication (`ProtectedRoute` redirects unauthenticated users to `/login`).
- **Summary**: Dynamically calculated total investment, current value, holdings count, and P&L from MongoDB.
- **Holdings**: Dynamic holdings table with P&L color coding and interactive `VerticalGraph` (Chart.js).
- **Positions**: Positions table loaded from MongoDB Atlas.
- **Orders**: Latest-first order history table with `BUY` / `SELL` color coding.
- **WatchList**: Stock list with `DoughnutChart` (Chart.js) and hover actions.
- **Buy / Sell Action Windows**:
  - Locally (with `DEMO_MODE=false`): Validates inputs, updates holdings/average cost atomically, removes holdings when quantity hits zero, and refreshes Orders, Holdings, Summary, and graphs via React Context.
  - On public production deployment (`DEMO_MODE=true`): Read-only educational mode — order submission is disabled both on the UI and backend (`403`).
- **My Account** (`/account`): Displays authenticated user's full name, email, member-since date, **Back to Website**, and **Logout**.

### Backend API & Security (`backend/`)
- Express 5 + Mongoose REST API connected to **MongoDB Atlas**.
- **bcrypt** password hashing (12 salt rounds, 72-byte max validation) and verification (`bcrypt.compare`).
- **JWT** authentication stored strictly in **`HttpOnly`, `SameSite=Lax`** cookies (`Secure` in production) — no tokens in `localStorage`.
- **CSRF protection** using double-submit cookie + `X-CSRF-Token` header verified with `crypto.timingSafeEqual`.
- **Login rate limiting** via `express-rate-limit` (10 attempts per 15 minutes per IP).
- Restricted CORS allowlist with `credentials: true`.
- Normalized unique email index on the `users` collection; password hashes are never returned by API responses.
- Serverless-ready Express export via `api/index.js` for single-origin Vercel deployment.

---

## Architecture

```mermaid
flowchart LR
  User[Browser] --> FE["frontend (Vite React SPA) — /"]
  User --> DB["dashboard (Vite React SPA) — /dashboard"]
  FE -- "Axios + HttpOnly Cookie + CSRF" --> API["backend (Express API) — /api/*"]
  DB -- "Axios + HttpOnly Cookie + CSRF" --> API
  API --> MDB[(MongoDB Atlas)]
```

In production on **Vercel**, `scripts/build-vercel.cjs` builds both React apps into a shared static output (`public/` and `public/dashboard/`), while `vercel.json` routes `/api/*` to the serverless Express handler (`api/index.js`). Serving all three from a **single origin** enables shared `HttpOnly` JWT cookie authentication without cross-domain cookie issues.

---

## Folder Structure

```text
StockMarket-Monorepo/
├── api/
│   └── index.js                 # Vercel serverless entry point exporting Express app
├── backend/
│   ├── middleware/
│   │   └── authMiddleware.js    # JWT requireAuth & double-submit CSRF verification
│   ├── model/
│   │   ├── HoldingModel.js
│   │   ├── OrdersModel.js
│   │   ├── PositionsModel.js
│   │   └── UserModel.js
│   ├── routes/
│   │   └── authRoutes.js        # /api/auth (csrf-token, signup, login, logout, me)
│   ├── schemas/
│   │   ├── HoldingSchema.js
│   │   ├── OrdersSchema.js
│   │   ├── PositionsSchema.js
│   │   └── UserSchema.js
│   ├── .env.example
│   ├── index.js                 # Express app & API routes
│   └── package.json
├── dashboard/
│   ├── public/
│   ├── src/
│   │   ├── components/          # Account, BuyActionWindow, SellActionWindow, Holdings, Orders, Positions, Summary, WatchList, Menu, TopBar, ProtectedRoute, Charts
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── data/
│   │   │   └── data.js
│   │   ├── api.js               # Credentialed Axios client + CSRF interceptor
│   │   ├── config.js            # Environment-driven URLs & DEMO_MODE
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js           # Dev port 5173, production base /dashboard/
├── frontend/
│   ├── public/Media/
│   ├── src/
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── landing_page/        # home, about, products, pricing, support, signup, auth
│   │   ├── api.js
│   │   ├── config.js
│   │   ├── App.jsx
│   │   ├── Footer.jsx / Footer.css
│   │   ├── Navbar.jsx
│   │   ├── OpenAcc.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js           # Dev port 5174
├── scripts/
│   └── build-vercel.cjs         # Installs deps (including Vite devDeps) & builds ./public
├── package.json                 # Root Vercel build script
├── vercel.json                  # Static output, SPA fallbacks, and /api rewrite
└── README.md
```

---

## API Endpoints

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | Health check, demo mode, and DB connection status |
| `GET` | `/api/auth/csrf-token` | Public | Issues CSRF cookie & token |
| `POST` | `/api/auth/signup` | CSRF | Register a new user account |
| `POST` | `/api/auth/login` | CSRF + Rate limit | Authenticate user and set `HttpOnly` JWT cookie |
| `POST` | `/api/auth/logout` | CSRF | Clear JWT cookie |
| `GET` | `/api/auth/me` | JWT cookie | Return currently authenticated user |
| `GET` | `/api/allHoldings` | JWT cookie | Fetch holdings records |
| `GET` | `/api/allPositions` | JWT cookie | Fetch positions records |
| `GET` | `/api/allOrders` | JWT cookie | Fetch orders sorted latest first |
| `POST` | `/api/newOrder` | JWT cookie + CSRF | Process demo BUY/SELL order (returns `403` when `DEMO_MODE=true`) |

*(Local non-prefixed aliases `/allHoldings`, `/allPositions`, `/allOrders`, `/newOrder` are also preserved in `backend/index.js`.)*

---

## Local Installation & Setup

### Prerequisites
- Node.js 20.19+ or 22.12+
- MongoDB Atlas connection string

### 1. Clone the repository
```bash
git clone https://github.com/AmandeepSingh455/Stock-Market-App-Zerodha-Clone-.git
cd Stock-Market-App-Zerodha-Clone-
```

### 2. Configure environment variables
Create `.env` files inside `backend/`, `frontend/`, and `dashboard/` based on their `.env.example` templates.

**`backend/.env` (safe example):**
```env
MONGO_URL=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/zerodha
MONGO_DB_NAME=zerodha
JWT_SECRET=<strong_random_64_byte_hex_secret>
PORT=3002
NODE_ENV=development
DEMO_MODE=false
FRONTEND_URL=http://localhost:5174
DASHBOARD_URL=http://localhost:5173
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:5174
```

**`frontend/.env` and `dashboard/.env` (local dev example):**
```env
VITE_API_URL=http://localhost:3002
VITE_FRONTEND_URL=http://localhost:5174
VITE_DASHBOARD_URL=http://localhost:5173
VITE_DEMO_MODE=false
```

> For production on Vercel, set `NODE_ENV=production`, `DEMO_MODE=true`, `MONGO_DB_NAME=zerodha_demo`, `VITE_API_URL=` (empty string for same-origin `/api`), `VITE_FRONTEND_URL=/`, `VITE_DASHBOARD_URL=/dashboard`, `VITE_DASHBOARD_BASE=/dashboard/`, and `VITE_DEMO_MODE=true`. Never commit `.env` files or secrets.

### 3. Install dependencies & run all three apps

```bash
# Terminal 1 — Backend (http://localhost:3002)
cd backend
npm ci
npm start

# Terminal 2 — Frontend (http://localhost:5174)
cd frontend
npm ci
npm run dev

# Terminal 3 — Dashboard (http://localhost:5173)
cd dashboard
npm ci
npm run dev
```

### 4. Production build (Vercel single-origin output)
```bash
npm run build
```
This builds `frontend` into `./public` and `dashboard` (with base `/dashboard/`) into `./public/dashboard`.

---

## Author

**Amandeep Singh**  
GitHub: [@AmandeepSingh455](https://github.com/AmandeepSingh455)

---

## Disclaimer

This is an **educational MERN stack project** created strictly for learning and portfolio demonstration purposes. It does not connect to any real brokerage, exchange, trading, or payment APIs, and no real money or securities transactions occur. Public deployments run in read-only demo mode using sample data.

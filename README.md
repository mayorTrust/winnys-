# WINNYS — Corporate Website, E-Commerce & Hospitality Platform

A complete, commercial-grade digital platform for **WINNYS**, representing both associated divisions located at **Winnys Plaza, Magbon Bus Stop, Agunmo / Oko-Afo Axis, Lagos, Nigeria**:

- **Winnys Mart** — Retail supermarket e-commerce (groceries, beverages, snacks, household essentials, personal care, frozen foods).
- **Winny's Meals** — Restaurant ordering, takeaway, dine-in, local delivery, bulk soup orders, and outdoor/corporate event catering (African cuisine, Chinese cuisine, breakfast, snacks, pastries, drinks).

---

## Architecture & Tech Stack

### Frontend (`client/`)
- **React 18** + **Vite 6** (JavaScript, no TypeScript)
- **Tailwind CSS 3** with globally editable WINNYS design tokens (`client/src/styles/index.css`)
- **Framer Motion** (smooth entrances, transitions, and full `prefers-reduced-motion` support)
- **Lucide React** + custom duotone geometric SVG illustrations (`client/src/assets/illustrations/WinnysIllustrations.jsx`)
- **React Router 6** with route-level code splitting
- Local optimized **WebP** photography (`client/public/images/`)

### Backend (`server/`)
- **Node.js** + **Express.js**
- **MongoDB** + **Mongoose** (11 core models: `User`, `Admin`, `Category`, `Product`, `Inventory`, `MenuItem`, `Customer`, `Order`/`OrderItem`, `Payment`, `CateringEnquiry`, `ContactEnquiry`)
- **Security**: JWT admin authentication, `bcryptjs` password hashing, role-based access control, `helmet`, `cors`, `express-rate-limit`, server-side input validation, Multer image upload validation
- **Payments**: Server-side **Paystack** initialization, server-side transaction verification, and HMAC SHA-512 webhook handler

---

## Project Structure

```text
winnys/
├── .env.example                 # Template for server & client environment variables
├── API.md                       # Complete REST API documentation
├── README.md                    # Setup, deployment & management launch checklist
├── package.json                 # Root helper scripts
├── client/
│   ├── index.html               # SEO, Open Graph, fonts
│   ├── public/
│   │   ├── favicon.svg
│   │   ├── robots.txt
│   │   ├── sitemap.xml
│   │   └── images/              # 17 local optimized WebP photographs
│   └── src/
│       ├── assets/              # WINNYS SVG logo & 6 custom SVG illustrations
│       ├── components/          # buttons, cards, common, forms, layout, navigation
│       ├── config/              # Editable business configuration & placeholders
│       ├── context/             # CartContext & AuthContext
│       ├── hooks/               # SEO & structured data hook
│       ├── pages/               # Home, About, Mart, Products, ProductDetails,
│       │                        # Meals, Catering, Contact, Cart, Checkout,
│       │                        # PaymentCallback, Legal, and admin/*
│       ├── services/            # API client
│       ├── styles/              # Global CSS design tokens
│       └── utils/               # NGN currency formatting & WhatsApp builder
└── server/
    ├── app.js                   # Express application
    ├── server.js                # Entry point
    ├── config/db.js             # MongoDB connection (supports local/Atlas/in-memory dev)
    ├── controllers/             # Auth, Category, Product, Menu, Order, Payment, Enquiry, Dashboard
    ├── middleware/              # Auth, RBAC, Multer uploads, validation, error handler
    ├── models/                  # Mongoose schemas
    ├── routes/                  # Modular Express routers
    ├── services/paystackService.js
    ├── tests/api.test.js        # Automated full-stack API integration test suite
    └── utils/                   # Editable sample catalogue seeders
```

---

## Local Installation & Running

### Prerequisites
- **Node.js 20+** and **npm 10+**
- **MongoDB** (local MongoDB Community Server or a free MongoDB Atlas cluster) — *or set `USE_MEMORY_DB=true` in `server/.env` for instant local preview without installing MongoDB.*

### 1. Install Dependencies
```bash
cd /root/winnys
npm run install:all
```

### 2. Configure Environment Variables
Copy `.env.example` into `server/.env` and `client/.env`:
```bash
cp .env.example server/.env
cp .env.example client/.env
```
Edit `server/.env` to set:
- `MONGO_URI` (or set `USE_MEMORY_DB=true` for a quick local preview)
- `JWT_SECRET` (strong random string)
- `ADMIN_SEED_EMAIL` and `ADMIN_SEED_PASSWORD`
- `PAYSTACK_SECRET_KEY` (use a Paystack Test Secret Key `sk_test_...` for testing; leave blank to test with the built-in local test simulation flow)

Edit `client/.env` to configure verified WINNYS phone numbers, WhatsApp numbers, official email, opening hours, social links, and exact Magbon GPS coordinates.

### 3. Start Backend & Frontend
In Terminal 1 (Backend API on `http://localhost:5000`):
```bash
npm run dev:server
```
> On first startup, the server automatically seeds the initial Admin account, categories, and clearly labeled editable sample products & menu items if the database is empty. You can also run `npm run seed` manually.

In Terminal 2 (Frontend Vite dev server on `http://localhost:5173`):
```bash
npm run dev:client
```

### 4. Access the Admin Dashboard
Navigate directly to **`http://localhost:5173/admin/login`** (intentionally not linked in public navigation).
- Default development seed email: `admin@winnys.ng`
- Default development seed password: `ChangeMeNow!2026` *(Change immediately before production!)*

---

## Running Tests & Production Build

```bash
# Run automated backend API, Auth, Order, Inventory, and Paystack verification tests
npm test --prefix server

# Build optimized production frontend bundle
npm run build --prefix client
```

---

## Deployment Instructions

### Option A — Single Node.js Server (VPS / Render / Railway / Fly.io)
1. Provision a **MongoDB Atlas** database and copy the connection string into `MONGO_URI`.
2. Set `NODE_ENV=production`, `USE_MEMORY_DB=false`, `JWT_SECRET`, `PAYSTACK_SECRET_KEY`, `CLIENT_URL`, and `PAYSTACK_CALLBACK_URL` in your hosting provider's environment variables.
3. Build the frontend:
   ```bash
   npm run install:all && npm run build
   ```
4. Start the Express server (which serves both `/api` and the built `client/dist` static bundle in `NODE_ENV=production`):
   ```bash
   npm start
   ```
5. Configure your **Paystack Webhook URL** in the Paystack Dashboard to:
   `https://your-domain.com/api/payments/webhook/paystack`

### Option B — Split Hosting (Vercel/Netlify Frontend + Render/Railway Backend)
1. Deploy `server/` to Render or Railway with all `server/.env` variables set (`CLIENT_URL=https://winnys.ng`).
2. Deploy `client/` to Vercel or Netlify with `VITE_API_URL=https://api.winnys.ng/api` and all `VITE_*` business configuration variables.
3. For persistent product/meal image uploads on ephemeral cloud hosts, attach a persistent disk mounted at `server/uploads` or connect an S3/Cloudinary storage adapter in `server/middleware/upload.js`.

---

## Missing Business Information Required From Management Before Launch

In strict accordance with brand integrity, **no company history, official statistics, certifications, customer testimonials, phone numbers, or actual inventory prices were fabricated**. Before switching to production, management should supply:

1. **Official Brand Assets**
   - Official WINNYS / Winnys Mart / Winny's Meals logo files (SVG/PNG) and final brand colour approval (red `#D92332`, yellow `#FFC928`, white `#FFFFFF` tokens are editable in `client/src/styles/index.css`).
2. **Verified Contact Details** (`client/.env`)
   - Official Winnys Mart telephone number & WhatsApp number (`VITE_OFFICIAL_PHONE_MART`, `VITE_WHATSAPP_MART_NUMBER`).
   - Official Winny's Meals telephone number & WhatsApp number (`VITE_OFFICIAL_PHONE_MEALS`, `VITE_WHATSAPP_MEALS_NUMBER`, `VITE_WHATSAPP_CATERING_NUMBER`).
   - Official business email address (`VITE_OFFICIAL_EMAIL`).
   - Official opening hours for both Winnys Mart and Winny's Meals (`VITE_BUSINESS_HOURS_MART`, `VITE_BUSINESS_HOURS_MEALS`).
   - Official Instagram, Facebook, and X/Twitter URLs.
3. **Exact Location Pin & Delivery Policy**
   - Exact verified GPS latitude & longitude of Winnys Plaza, Magbon Bus Stop (`VITE_MAP_LAT`, `VITE_MAP_LNG`).
   - Confirmed delivery coverage zones and delivery fee schedule.
4. **Actual Inventory & Restaurant Menu**
   - Replace the 12 sample Winnys Mart products and 10 sample Winny's Meals dishes via `/admin/products` and `/admin/meals` with real SKUs, stock counts, official NGN pricing, and actual premises/food photography.
5. **Company Profile & Legal Policies**
   - Official company story / founding overview for the About page (`client/src/pages/About.jsx`).
   - Legal review of Privacy Policy and Terms of Service (`client/src/pages/Legal.jsx`), including refund and catering cancellation terms.
6. **Production Credentials**
   - Live Paystack secret key (`PAYSTACK_SECRET_KEY=sk_live_...`), production MongoDB Atlas URI, custom domain (`winnys.ng` + SSL), and unique production Administrator password.

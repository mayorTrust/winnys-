# WINNYS Platform REST API Documentation

Base URL (local): `http://localhost:5000/api`

All responses return JSON with `{ "success": true|false, ... }`.
Protected administrator routes require header:
`Authorization: Bearer <JWT_TOKEN>`

---

## Health

- **`GET /api/health`** — Service health check.

---

## Authentication (`/api/auth`)

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/admin/login` | Public (rate-limited) | Authenticate admin with `{ email, password }`. Returns `{ token, admin }`. |
| `GET` | `/api/auth/admin/me` | Admin JWT | Returns the authenticated administrator profile. |
| `PUT` | `/api/auth/admin/password` | Admin JWT | Updates admin password `{ currentPassword, newPassword }`. |

---

## Categories (`/api/categories`)

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/categories?division=mart\|meals` | Public | List active categories for Winnys Mart or Winny's Meals. |
| `POST` | `/api/categories` | Admin (`superadmin`, `admin`, `manager`) | Create category `{ name, division, description, sortOrder }`. |
| `PUT` | `/api/categories/:id` | Admin (`superadmin`, `admin`, `manager`) | Update category fields. |
| `DELETE` | `/api/categories/:id` | Admin (`superadmin`, `admin`) | Delete a category. |

---

## Products — Winnys Mart (`/api/products`)

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/products` | Public | Query params: `search`, `category`, `sort` (`featured`, `price_asc`, `price_desc`, `name_asc`, `newest`), `featured`, `inStock`, `page`, `limit`. |
| `GET` | `/api/products/:idOrSlug` | Public | Fetch full product details plus up to 4 related products. |
| `POST` | `/api/products/upload` | Admin | Multipart form-data (`image`) upload (JPEG/PNG/WebP/AVIF, max 5MB). Returns `{ url }`. |
| `POST` | `/api/products` | Admin | Create a supermarket product and initialize its `Inventory` record. |
| `PUT` | `/api/products/:id` | Admin | Update product details, price, availability, or stock (syncs `Inventory` history). |
| `DELETE` | `/api/products/:id` | Admin | Remove product and its inventory record. |

---

## Restaurant Menu — Winny's Meals (`/api/menu`)

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/menu` | Public | Query params: `search`, `category`, `availableOnly`, `featured`. |
| `GET` | `/api/menu/:idOrSlug` | Public | Fetch single menu item details. |
| `POST` | `/api/menu` | Admin | Add a new meal/pastry item. |
| `PUT` | `/api/menu/:id` | Admin | Edit meal details, price, image, or daily availability. |
| `DELETE` | `/api/menu/:id` | Admin | Delete a menu item. |

---

## Orders (`/api/orders`)

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/orders` | Public | Create a Mart, Meals, or Mixed order. Recomputes all item prices strictly from MongoDB records. |
| `GET` | `/api/orders/track/:orderNumber` | Public | Look up an order by `orderNumber` or `paymentReference`. |
| `GET` | `/api/orders` | Admin | List orders with optional filters: `status`, `paymentStatus`, `division`, `page`, `limit`. |
| `GET` | `/api/orders/:id` | Admin | View complete order, items, payment, and customer snapshot. |
| `PATCH` | `/api/orders/:id/status` | Admin | Update `status` (`pending`, `confirmed`, `preparing`, `ready`, `out_for_delivery`, `delivered`, `completed`, `cancelled`) and/or `paymentStatus`. |

---

## Payments — Paystack (`/api/payments`)

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/payments/initialize` | Public | Initialize Paystack checkout server-side for `{ orderId, callbackUrl }`. Never exposes secret keys. |
| `GET` | `/api/payments/verify/:reference` | Public | Verifies transaction strictly server-side against Paystack API, validates paid amount in kobo, updates `Payment` & `Order`, deducts product stock, and updates `Customer` totals idempotently. |
| `POST` | `/api/payments/webhook/paystack` | Paystack HMAC | Validates `x-paystack-signature` using HMAC SHA-512 and reconciles `charge.success` events. |

---

## Enquiries (`/api/enquiries`)

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/enquiries/contact` | Public | Submit general, customer support, mart, meals, or business enquiry. |
| `POST` | `/api/enquiries/catering` | Public | Submit outdoor catering, corporate catering, event, or bulk soup enquiry. |
| `GET` | `/api/enquiries/admin` | Admin | Fetch both contact and catering enquiries. |
| `PATCH` | `/api/enquiries/admin/contact/:id` | Admin | Update contact enquiry `status` and `adminNotes`. |
| `PATCH` | `/api/enquiries/admin/catering/:id` | Admin | Update catering enquiry `status` and `adminNotes`. |

---

## Admin Dashboard Analytics (`/api/dashboard`)

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/dashboard/summary` | Admin | Returns real database metrics: total orders, paid sales revenue (NGN), product count, menu item count, open enquiries, low-stock alerts, recent orders, and recent enquiries. |

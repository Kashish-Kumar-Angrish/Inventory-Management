# Stockroom — Inventory Management

Stockroom is a full-stack inventory management application with user authentication and owner-scoped product management. The React frontend provides a dashboard, catalog tools, reports, and account settings; the Express and MongoDB backend stores users and products.

## Overview

- Register and sign in with hashed passwords and JWT authentication.
- Create, search, filter, edit, delete, and export products.
- Track stock quantity, low-stock products, and inventory value.
- View dashboard and report summaries.
- Keep product data separate for each signed-in account.
- Run the catalog sample at `/part-1` without an account.

## Demo Routes

| Route | Description |
| --- | --- |
| `/` | Dashboard |
| `/products` | Product catalog and CRUD |
| `/orders` | Orders demo |
| `/reports` | Inventory reports |
| `/settings` | Account and session settings |
| `/part-1` | Standalone catalog sample |

The authenticated frontend stores the active account and JWT in browser local storage under `stockroom-user`.

## Technology Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 19, Vite 8, React Router 7, Tailwind CSS 4, Custom CSS |
| Backend | Node.js ES modules, Express 5, Mongoose 9 |
| Database | MongoDB |
| Authentication | bcryptjs and JSON Web Tokens |
| API communication | Fetch API with bearer-token authentication |

## Project Structure

```text
Inventory-Management/
├── backend/
│   ├── config/db.js
│   ├── controller/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── package.json
│   └── server.js
└── frontend/
    ├── public/
    ├── src/
    │   ├── api/
    │   ├── component/
    │   ├── context/
    │   ├── pages/
    │   ├── App.jsx
    │   └── main.jsx
    ├── package.json
    └── vite.config.js
```

## Requirements

- Node.js `20.19+` or `22.12+`
- npm
- MongoDB running locally or a MongoDB connection string
- Two terminal windows for local development

## Quick Start

All commands below use Windows PowerShell and assume the repository root is open.

### 1. Configure the backend

Create `backend/.env`:

```env
PORT=4000
MONGO_URI=mongodb://localhost:27017/inventory_management
JWT_SECRET=<replace-with-a-long-random-secret>
FRONTEND_URI=http://localhost:5173
```

Generate a JWT secret:

```powershell
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

`JWT_SECRET` is required. `MONGO_URI` is optional in local development because the backend has a local MongoDB default. `FRONTEND_URI` accepts a comma-separated list of additional allowed origins.

### 2. Install dependencies

```powershell
cd backend
npm install

cd ../frontend
npm install

cd ..
```

### 3. Start MongoDB

Start the local MongoDB service or confirm that `MONGO_URI` points to an accessible database.

### 4. Start the backend

```powershell
cd backend
npm start
```

The API starts at `http://localhost:4000`. Opening `/` should return `Hello World!`.

### 5. Start the frontend

In a second terminal:

```powershell
cd frontend
npm run dev
```

Open `http://localhost:5173` unless Vite prints a different URL.

For local development, Vite forwards `/api` requests to `http://localhost:4000`. No frontend environment file is required for this setup.

## Frontend Environment

To use a separately hosted backend, create `frontend/.env`:

```env
VITE_URI=https://your-api.example.com
# VITE_API_URL takes precedence when both variables are set.
```

Restart Vite after changing environment variables.

## Backend Environment

| Variable | Required | Default | Purpose |
| --- | --- | --- | --- |
| `JWT_SECRET` | Yes | None | Signs and verifies JWTs |
| `MONGO_URI` | No | `mongodb://localhost:27017/inventory_management` | MongoDB connection string |
| `PORT` | No | `4000` | Backend listening port |
| `FRONTEND_URI` | No | Empty | Additional comma-separated CORS origins |

The backend automatically allows `http://localhost:5173` and `http://127.0.0.1:5173` during development.

## API Reference

### Authentication

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| POST | `/api/user/register` | None | Register an account |
| POST | `/api/user/login` | None | Sign in and return a JWT |

Register:

```json
{
  "name": "Alex Morgan",
  "email": "alex@example.com",
  "password": "secure-password"
}
```

Login:

```json
{
  "email": "alex@example.com",
  "password": "secure-password"
}
```

Tokens expire after five days.

### Products

Send `Authorization: Bearer <token>` with every product request.

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/products` | List products owned by the account |
| POST | `/api/products` | Create a product |
| PUT | `/api/products/:id` | Update an owned product |
| DELETE | `/api/products/:id` | Delete an owned product |

Product body:

```json
{
  "productName": "Studio Headphones",
  "category": "electronics",
  "price": 129.99,
  "quantity": 24,
  "sku": "ST-1001",
  "color": "violet"
}
```

Categories: `electronics`, `grocery`, `clothing`, or `stationery`. Quantity must be `0` or greater.

## Available Commands

### Frontend

```powershell
cd frontend
npm run dev      # Start the Vite development server
npm run build    # Create a production build
npm run preview  # Preview the production build locally
npm run lint     # Run ESLint
```

### Backend

```powershell
cd backend
npm start        # Start the server with nodemon
npm test         # Placeholder only; no automated tests are configured
```

## Implementation Notes

- Orders are currently frontend demo data and are not stored in MongoDB.
- Dashboard and report sales totals include static demo values.
- Settings profile fields are read-only because profile updates are not implemented.
- Notifications, password reset, and create-order controls are UI placeholders.
- Product CRUD is persisted and isolated by the authenticated account.

## Troubleshooting

### `JWT_SECRET is required`

Create `backend/.env` with a non-empty `JWT_SECRET`, then restart the backend.

### MongoDB connection fails

Verify that MongoDB is running and that `MONGO_URI` matches its host and database name.

### Frontend cannot reach the API

For local development, confirm that the backend is running on port `4000` and that `frontend/vite.config.js` proxy settings are unchanged. For a remote backend, set `VITE_URI` or `VITE_API_URL` and restart Vite.

### CORS origin is rejected

Add the frontend origin to `FRONTEND_URI` as a full HTTP or HTTPS URL. Separate multiple origins with commas.

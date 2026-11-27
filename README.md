# Stockroom Inventory Management

Stockroom is a full-stack inventory management application for authentication and product management. The React frontend provides an inventory dashboard and catalog interface, while the Express and MongoDB backend provides user accounts and owner-scoped product CRUD.

## Features

- User registration and login with bcrypt password hashing
- JWT authentication with five-day token expiry
- Sign-out and local browser session persistence
- Create, view, edit, search, filter, export, and delete products
- User-specific products; each product is associated with its authenticated owner
- Inventory summaries for stock units, low-stock items, and inventory value
- Dashboard, products, orders, reports, and settings interface
- Responsive navigation and product-management dialog
- CSV export for the currently filtered product list

## Technology Stack

### Frontend

- React 19
- Vite 8
- React Router 7
- Tailwind CSS 4
- Custom CSS
- Native Fetch API

### Backend

- Node.js with ES modules
- Express 5
- MongoDB with Mongoose 9
- JSON Web Tokens
- bcryptjs
- CORS
- dotenv

## Project Structure

```text
.
|-- backend/
|   |-- config/
|   |   `-- db.js
|   |-- controller/
|   |   |-- authController.js
|   |   `-- productController.js
|   |-- middleware/
|   |   `-- authMiddleware.js
|   |-- models/
|   |   |-- productModel.js
|   |   `-- userModel.js
|   |-- routes/
|   |   |-- productRoute.js
|   |   `-- userRoute.js
|   |-- package.json
|   `-- server.js
`-- frontend/
    |-- public/
    |-- src/
    |   |-- component/
    |   |   |-- Icon.jsx
    |   |   `-- Navbar.jsx
    |   |-- pages/
    |   |   |-- AuthPage.jsx
    |   |   |-- Dashboard.jsx
    |   |   |-- Orders.jsx
    |   |   |-- Products.jsx
    |   |   |-- Reports.jsx
    |   |   `-- Settings.jsx
    |   |-- App.jsx
    |   |-- api.js
    |   |-- App.css
    |   `-- main.jsx
    |-- index.html
    |-- package.json
    `-- vite.config.js
```

## Prerequisites

- Node.js 20.19+ or 22.12+ (the version required by Vite 8)
- npm
- MongoDB, either local or hosted

## Environment Configuration

Create `backend/.env` with:

```env
PORT=4000
MONGO_URI=mongodb://localhost:27017/inventory_management
JWT_SECRET=<a-long-random-secret>
FRONTEND_URI=http://localhost:5173
```

The backend loads this file whether you start it from the `backend` directory or the project root. Generate a secret in PowerShell with `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"` and use the output as `JWT_SECRET`. The server will not start if this value is missing.

`FRONTEND_URI` is the CORS allowlist. Separate multiple origins with commas. Local Vite origins on ports 5173 are allowed automatically for development.

Create `frontend/.env` for a separately hosted backend:

```env
VITE_URI=http://localhost:4000
# VITE_API_URL is also supported and takes precedence.
```

For local development, `VITE_URI` may be omitted because Vite proxies `/api` requests to `http://localhost:4000`.

## Installation

Install backend dependencies:

```powershell
cd backend
npm install
```

Install frontend dependencies:

```powershell
cd ../frontend
npm install
```

## Running the Application

Start MongoDB, then run the backend from the `backend` directory:

```powershell
npm start
```

The API is available at `http://localhost:4000` by default. The backend health/root endpoint responds with `Hello World!`.

In another terminal, start the frontend from the `frontend` directory:

```powershell
npm run dev
```

Open the Vite URL printed in the terminal, normally `http://localhost:5173`.

## API Endpoints

### Authentication

| Method | Endpoint | Authentication | Description |
| --- | --- | --- | --- |
| POST | `/api/user/register` | None | Create a user account |
| POST | `/api/user/login` | None | Log in and receive a JWT |

Registration and login request bodies:

```json
{
  "name": "Alex Morgan",
  "email": "alex@example.com",
  "password": "secure-password"
}
```

The `name` field is only required for registration. Successful authentication returns the user details and a `token`.

### Products

All product endpoints require `Authorization: Bearer <token>`.

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/products` | List products owned by the authenticated user |
| POST | `/api/products` | Create a product |
| PUT | `/api/products/:id` | Update a product owned by the authenticated user |
| DELETE | `/api/products/:id` | Delete a product owned by the authenticated user |

Product request body:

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

Supported categories are `electronics`, `grocery`, `clothing`, and `stationery`. Quantity must be zero or greater.

## Frontend Routes

| Route | Description |
| --- | --- |
| `/` | Inventory dashboard |
| `/products` | Product catalog and CRUD interface |
| `/orders` | Order-management demo |
| `/reports` | Reporting and inventory insights |
| `/settings` | Account and session settings |

The active user is stored in browser local storage under `stockroom-user` and is removed when the user signs out.

## Current Implementation Notes

- Orders are currently frontend sample data and are not persisted through the backend.
- Sales and report totals shown on the dashboard and reports pages include static demo values.
- The settings page has read-only profile fields; backend profile editing is not implemented.
- Notifications, password reset, and create-order actions are UI placeholders.
- Product CRUD is connected to MongoDB and is isolated by authenticated user.

## Build and Validation

Create a production frontend build:

```powershell
cd frontend
npm run build
```

Run the frontend linter:

```powershell
npm run lint
```

Preview the production build:

```powershell
npm run preview
```

The backend currently has no automated test suite:

```powershell
npm test
```

This command is a placeholder and does not run tests.
# Stockroom

Stockroom is the inventory management frontend for this project.

## Run locally

Set `VITE_URI` in `frontend/.env` to the backend origin (the current Render URL is already configured there). For local development, set it to `http://localhost:4000`. Then run the backend and frontend:

```sh
npm run dev
```

The frontend reads `VITE_URI` (or `VITE_API_URL`) and sends requests to that backend. If neither variable is set, the Vite development server proxies `/api` requests to `http://localhost:4000`.

When running the backend separately, set `FRONTEND_URI` in `backend/.env` to the exact frontend origin (for example, `http://localhost:5173`). Multiple origins can be comma-separated.

Sign-in and registration use `/api/user/login` and `/api/user/register`. Authenticated product list/create/update/delete requests use `/api/products`. The session token is saved in browser local storage and cleared on sign-out. Orders and sales report totals are still sample UI data because those backend endpoints are not implemented.

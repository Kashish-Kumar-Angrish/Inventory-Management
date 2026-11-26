# Stockroom

Stockroom is the inventory management frontend for this project.

## Run locally

Start the backend on port `4000`, then run the frontend:

```sh
npm run dev
```

The Vite development server proxies `/api` requests to `http://localhost:4000`. Set `VITE_API_URL` to the user API base URL (for example, `https://api.example.com/api/user`) when deploying the frontend separately.

Sign-in and registration use the backend `/api/user/login` and `/api/user/register` endpoints. The session token is saved in browser local storage and cleared on sign-out. Product changes are saved in local storage; orders and report totals are sample UI data until corresponding backend endpoints are added.

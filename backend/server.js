import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import userRouter from './routes/userRoute.js';
import productRouter from './routes/productRoute.js';

dotenv.config({ path: fileURLToPath(new URL('./.env', import.meta.url)) });

if (!process.env.JWT_SECRET?.trim()) {
  throw new Error('JWT_SECRET is required. Add a non-empty JWT_SECRET to backend/.env before starting the server.');
}

const app = express();

//middleware
const normalizeOrigin = (origin) => origin.trim().replace(/\/+$/, "");

const configuredOrigins = (process.env.FRONTEND_URI || "")
  .split(",")
  .map(normalizeOrigin)
  .filter(Boolean);

for (const origin of configuredOrigins) {
  try {
    const url = new URL(origin);
    if (!["http:", "https:"].includes(url.protocol)) {
      throw new Error("CORS origins must use HTTP or HTTPS");
    }
  } catch (error) {
    throw new Error(`Invalid FRONTEND_URI origin "${origin}": ${error.message}`);
  }
}

const allowedOrigins = new Set([
  ...configuredOrigins,
  "http://localhost:5173",
  "http://127.0.0.1:5173",
]);

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.has(normalizeOrigin(origin))) {
      callback(null, true);
      return;
    }

    const error = new Error("Origin is not allowed by CORS");
    error.status = 403;
    callback(error);
  },
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));
app.use(express.json());
app.use(express.urlencoded({extended: true}));


//Routes
app.use('/api/user', userRouter);
app.use('/api/products', productRouter);

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.use((error, req, res, next) => {
  if (error.status === 403) {
    return res.status(403).json({ success: false, message: error.message });
  }
  return next(error);
});

const port = process.env.PORT || 4000;

const startServer = async () => {
    try {
        await connectDB();
        app.listen(port, () => {
            console.log(`Server is running on port ${port}`);
        });
    } catch (error) {
        console.error('Failed to connect to MongoDB. Server was not started:', error);
        process.exitCode = 1;
    }
};

startServer();
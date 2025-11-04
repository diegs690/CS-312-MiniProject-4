// backend/src/server.js
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

import authRoutes from './routes/auth.js';
import postRoutes from './routes/posts.js';

dotenv.config();

const app = express();

// ---------- Core middleware ----------
app.use(express.json({ limit: '1mb' }));
app.use(cors({ origin: (process.env.CORS_ORIGIN || 'http://localhost:5173').split(',').map(s=>s.trim()) }));
app.use(express.urlencoded({ extended: false }));
app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);


// Allow multiple comma-separated origins in CORS_ORIGIN, fallback to Vite default
const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map(s => s.trim());

app.use(
  cors({
    origin: function (origin, cb) {
      // allow non-browser clients (curl/Postman) and same-origin
      if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
      cb(new Error(`CORS blocked: ${origin}`));
    },
    credentials: false
  })
);

// ---------- Health & docs ----------
app.get('/api/health', (_req, res) => res.json({ ok: true }));

// Friendly root page so hitting http://localhost:8000/ doesn’t show “Cannot GET /”
app.get('/', (_req, res) => {
  res.json({
    name: 'React Blog API',
    health: '/api/health',
    endpoints: {
      auth: {
        signup: 'POST /api/auth/signup',
        signin: 'POST /api/auth/signin'
      },
      posts: {
        list: 'GET /api/posts',
        one: 'GET /api/posts/:id',
        create: 'POST /api/posts (Bearer token)',
        update: 'PUT /api/posts/:id (Bearer token; owner only)',
        remove: 'DELETE /api/posts/:id (Bearer token; owner only)'
      }
    }
  });
});

// ---------- API routes ----------
app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);

// ---------- 404 for unknown /api routes ----------
app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// ---------- Start server ----------
const port = process.env.PORT || 8000;
app.listen(port, () => {
  console.log(`API running on http://localhost:${port}`);
  console.log(`Allowed CORS origins: ${allowedOrigins.join(', ')}`);
});

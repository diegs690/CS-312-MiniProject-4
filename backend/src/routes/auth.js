import { Router } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { query } from '../db.js';

const router = Router();

function toIntOrNull(v) {
  if (v === undefined || v === null || v === '') return null;
  const n = Number(v);
  return Number.isFinite(n) ? Math.trunc(n) : null;
}

function publicUser(row) {
  // shape returned to the frontend
  return {
    id: row.id,
    user_id: row.user_id,
    name: row.name ?? null,
    age: row.age ?? null,
    occupation: row.occupation ?? null,
    city: row.city ?? null
  };
}

function sign(row) {
  const token = jwt.sign(
    { id: row.id, user_id: row.user_id },
    process.env.JWT_SECRET || 'dev_super_secret_change_me',
    { expiresIn: '7d' }
  );
  return { token, user: publicUser(row) };
}

// POST /api/auth/signup
router.post('/signup', async (req, res) => {
  try {
    const { user_id, password, name, occupation, city } = req.body;
    const age = toIntOrNull(req.body?.age);

    if (!user_id || !password) {
      return res.status(400).json({ error: 'user_id and password are required' });
    }

    const password_hash = await bcrypt.hash(password, 10);

    const insert = await query(
      `INSERT INTO users (user_id, password_hash, name, age, occupation, city)
       VALUES ($1,$2,$3,$4,$5,$6)
       RETURNING id, user_id, name, age, occupation, city`,
      [user_id, password_hash, name ?? null, age, occupation ?? null, city ?? null]
    );

    res.status(201).json(sign(insert.rows[0]));
  } catch (err) {
    // Unique violation on user_id
    if (err?.code === '23505') {
      return res.status(409).json({ error: 'user_id already exists' });
    }
    // Bad integer value, etc.
    if (err?.code === '22P02') {
      return res.status(400).json({ error: 'Invalid value for one of the fields (check age)' });
    }

    console.error('Signup error:', err);
    // Show detailed error while NODE_ENV=development
    const msg =
      process.env.NODE_ENV === 'development'
        ? (err?.message || 'Server error')
        : 'Server error';
    res.status(500).json({ error: msg });
  }
});

// POST /api/auth/signin
router.post('/signin', async (req, res) => {
  try {
    const { user_id, password } = req.body;
    if (!user_id || !password) {
      return res.status(400).json({ error: 'user_id and password are required' });
    }

    const found = await query(
      `SELECT id, user_id, password_hash, name, age, occupation, city
       FROM users WHERE user_id=$1`,
      [user_id]
    );

    if (found.rowCount === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const row = found.rows[0];
    const ok = await bcrypt.compare(password, row.password_hash);
    if (!ok) return res.status(401).json({ error: 'Invalid credentials' });

    res.json(sign(row));
  } catch (err) {
    console.error('Signin error:', err);
    const msg =
      process.env.NODE_ENV === 'development'
        ? (err?.message || 'Server error')
        : 'Server error';
    res.status(500).json({ error: msg });
  }
});

export default router;

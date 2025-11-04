import { Router } from 'express';
import { query } from '../db.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

// GET all posts (auth required)
router.get('/', requireAuth, async (req, res) => {
  try {
    const result = await query(
      `SELECT p.id, p.title, p.body, p.user_id as author_id, p.created_at, p.updated_at,
              u.user_id as author_user_id, u.name as author_name
       FROM posts p JOIN users u ON u.id = p.user_id
       ORDER BY p.created_at DESC`
    );
    res.json(result.rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET single post (auth required)
router.get('/:id', requireAuth, async (req, res) => {
  try {
    const result = await query(
      `SELECT p.id, p.title, p.body, p.user_id as author_id, p.created_at, p.updated_at,
              u.user_id as author_user_id, u.name as author_name
       FROM posts p JOIN users u ON u.id = p.user_id
       WHERE p.id=$1`,
      [req.params.id]
    );
    if (result.rowCount === 0) return res.status(404).json({ error: 'Not found' });
    res.json(result.rows[0]);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  }
});

// Create post (auth)
router.post('/', requireAuth, async (req, res) => {
  try {
    const { title, body } = req.body;
    if (!title || !body) return res.status(400).json({ error: 'title and body required' });
    const result = await query(
      `INSERT INTO posts (user_id, title, body)
       VALUES ($1,$2,$3)
       RETURNING id, user_id as author_id, title, body, created_at, updated_at`,
      [req.user.id, title, body]
    );
    res.status(201).json(result.rows[0]);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update post (only owner)
router.put('/:id', requireAuth, async (req, res) => {
  try {
    const { title, body } = req.body;
    const post = await query('SELECT id, user_id FROM posts WHERE id=$1', [req.params.id]);
    if (post.rowCount === 0) return res.status(404).json({ error: 'Not found' });
    if (post.rows[0].user_id !== req.user.id) return res.status(403).json({ error: 'Forbidden' });

    const result = await query(
      `UPDATE posts SET title=$1, body=$2, updated_at=NOW() WHERE id=$3
       RETURNING id, user_id as author_id, title, body, created_at, updated_at`,
      [title, body, req.params.id]
    );
    res.json(result.rows[0]);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete post (only owner)
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const post = await query('SELECT id, user_id FROM posts WHERE id=$1', [req.params.id]);
    if (post.rowCount === 0) return res.status(404).json({ error: 'Not found' });
    if (post.rows[0].user_id !== req.user.id) return res.status(403).json({ error: 'Forbidden' });

    await query('DELETE FROM posts WHERE id=$1', [req.params.id]);
    res.json({ success: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;

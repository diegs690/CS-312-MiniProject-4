import jwt from 'jsonwebtoken';

export function requireAuth(req, res, next) {
  try {
    const hdr = req.headers.authorization || req.headers.Authorization;
    if (!hdr || !hdr.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Missing Bearer token' });
    }
    const token = hdr.slice('Bearer '.length).trim();
    const secret = process.env.JWT_SECRET || 'dev_super_secret_change_me';

    const payload = jwt.verify(token, secret);
    // attach minimal user identity for routes to use
    req.user = { id: payload.id, user_id: payload.user_id };
    return next();
  } catch (err) {
    console.error('JWT verify failed:', err.message);
    return res.status(401).json({ error: 'Invalid token' });
  }
}

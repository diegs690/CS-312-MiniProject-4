-- Ensure demo user exists
INSERT INTO users (user_id, password_hash, name, city)
VALUES (
  'demo',
  '$2b$10$XvJvXy1aUuC2w3e2SgFhpeRBrkN1wDk2b3k6r2hJ0ZbVqvB0m3Wta', -- demo1234
  'Demo User',
  'Flagstaff'
)
ON CONFLICT (user_id) DO NOTHING;

-- Post 1: only insert if it doesn't already exist
INSERT INTO posts (user_id, title, body)
SELECT u.id,
       'Welcome to the React Blog',
       'This post is served from Postgres via Express.'
FROM users u
WHERE u.user_id = 'demo'
  AND NOT EXISTS (
    SELECT 1 FROM posts p
    WHERE p.user_id = u.id
      AND p.title   = 'Welcome to the React Blog'
      AND p.body    = 'This post is served from Postgres via Express.'
  );

-- Post 2: only insert if it doesn't already exist
INSERT INTO posts (user_id, title, body)
SELECT u.id,
       'Editing & Deleting',
       'Only the author can edit or delete this post.'
FROM users u
WHERE u.user_id = 'demo'
  AND NOT EXISTS (
    SELECT 1 FROM posts p
    WHERE p.user_id = u.id
      AND p.title   = 'Editing & Deleting'
      AND p.body    = 'Only the author can edit or delete this post.'
  );

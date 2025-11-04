# Backend (Node/Express/Postgres)


## Setup
1. Copy `.env.example` to `.env` and set values.
2. Install deps: `npm i`
3. Initialize DB: `npm run db:init && npm run db:seed`
4. Run dev server: `npm run dev` (or `npm start`)


API base: `http://localhost:8000/api`


- `POST /auth/signup` { user_id, password, name?, age?, occupation?, city? }
- `POST /auth/signin` { user_id, password }
- `GET /posts`
- `GET /posts/:id`
- `POST /posts` (Bearer token)
- `PUT /posts/:id` (Bearer token; owner only)
- `DELETE /posts/:id` (Bearer token; owner only)
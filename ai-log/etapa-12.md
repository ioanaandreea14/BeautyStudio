# Stage 12: AI log

## Tools
- Gemini

## Conversations
- https://gemini.google.com/app/b17723c79b17d43d (Full-stack containerization with Docker Compose, multi-stage Nginx build for React, and database retry resilience)

## Key requests

### 1. Preparing the backend for container startup resilience
- Asked: How to prevent the Node.js API container from crashing if MariaDB takes a few extra seconds to initialize during the first `docker compose up`.
- Got: Added an asynchronous `asteaptaDb` retry loop in `backend/src/server.js` (10 attempts with a 3-second pause) before binding the Express port, plus a `backend/Dockerfile` (`node:22-alpine`, `npm ci --omit=dev`, non-root `USER node`) and `backend/.dockerignore`.
- Changed or rejected: Removed the exposed `3306` host port from `db` in `docker-compose.yml` so MariaDB communicates exclusively over the internal Docker network (`DB_HOST: db`) after passing its healthcheck.

### 2. Building the frontend production image with Nginx and SPA routing
- Asked: How to package the React + Vite frontend for production so that client-side routes do not return `404` on browser refresh and API calls reach the backend container.
- Got: Created a two-stage `frontend/Dockerfile` (`node:22-alpine` for `npm run build` with `ARG VITE_API_URL=http://localhost:3001`, followed by `nginx:1.27-alpine`), `frontend/.dockerignore`, and `frontend/nginx.conf` with `try_files $uri $uri/ /index.html;` and immutable asset caching.
- Changed or rejected: Configured `CORS_ORIGIN` in `docker-compose.yml` to `http://localhost:8080` so the API accepts requests from the Nginx container port instead of the Vite dev port (`5173`).

### 3. Orchestrating the full stack and verifying persistence from scratch
- Asked: How to wire all three services (`db`, `backend`, `frontend`) in `docker-compose.yml`, fix a YAML list syntax error on the database volume, and place environment variables properly.
- Got: Fixed the missing `- ` list markers under `db.volumes`, updated the root `.env.example` with `JWT_SECRET`, `JWT_EXPIRES_IN`, `FRONTEND_PORT`, and `BACKEND_PORT`, and copied it to the root `.env` file while keeping backend/frontend local `.env` files separate.
- Changed or rejected: Verified the complete lifecycle on Windows PowerShell (`docker compose down -v`, `docker compose up --build -d`), tested route reloads on `/products/1`, and confirmed data persistence across `docker compose down` and `docker compose up -d` using a test product.

## What I learned / what did not work
- Understood the crucial difference between Docker internal service names (`db:3306` used by the Node backend) and host-mapped URLs (`http://localhost:3001` baked into the Vite bundle at build time because React runs in the user's browser, not inside the Nginx container).
- Saw why multi-stage Docker builds keep the final frontend image lightweight without Node or development dependencies, and why Nginx requires an explicit `try_files` fallback for React Router detail URLs.
- Confirmed how named volumes (`db_data`) preserve MariaDB records across container restarts (`down` + `up`), whereas `down -v` resets the database to `database/schema.sql`.
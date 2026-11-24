# Stage 9: AI log

## Tools
- Gemini

## Conversations
- https://gemini.google.com/app/01ed2cc90454e175 (Custom Node.js and Express REST API, server-side validation, CORS, and removing json-server)

## Key requests

### 1. Setting up the Express backend
- Asked: How to structure the `backend/` project with Express 5 and ES modules.
- Got: Created `backend/` in the repository root with `src/app.js` (middleware, 404, error handler), `src/server.js`, and `.env.example`.
- Changed or rejected: Moved `backend/` from `frontend/backend/` to the repository root (`BeautyStudio/backend/`).

### 2. Implementing REST routes and server-side validation
- Asked: How to implement all five CRUD routes and validation rules for the `products` resource.
- Got: Created `src/routes/products.js` with an in-memory product array and `src/validation.js` matching `frontend/src/constants.js` (`CATEGORIES`, `TARGET_AREAS`, `productName` length, boolean `inStock`).

### 3. Connecting the frontend and removing json-server
- Asked: How to switch `api.js` to the Express server and clean up `json-server`.
- Got: Updated `request()` in `frontend/src/api.js` to read `body.error`, deleted `frontend/db.json`, and removed `json-server` from `frontend/package.json`.

## What I learned / what did not work
- Learned how `cors()` resolves cross-origin blocks between ports `5173` and `3001`.
- Understood why server-side validation and field whitelisting are required beyond frontend form checks.
- Saw how centralizing requests in `api.js` allowed replacing the backend without changing React components.
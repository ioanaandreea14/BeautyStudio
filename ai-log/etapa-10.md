# Stage 10: AI log

## Tools
- Gemini

## Conversations
- https://gemini.google.com/app/f004cb6109be54b3 (MariaDB in Docker, parameterized SQL queries, LEFT JOIN with categories, and full CRUD with detail-page editing)

## Key requests

### 1. Setting up MariaDB in Docker and designing the schema
- Asked: How to configure MariaDB 11.4 via Docker Compose and adapt the relational schema to BeautyStudio (`users`, `categories`, `products`).
- Got: Created `docker-compose.yml`, root `.env.example`, and `database/schema.sql` with primary keys, foreign keys (`ON DELETE CASCADE` on `user_id`, `ON DELETE SET NULL` on `category_id`), `ENUM` (`target_area`, `routine_slot`), `BOOLEAN` (`in_stock`, `is_wishlist`), and initial seed data.
- Changed or rejected: Fixed YAML list indentation (`- `) under `volumes:` in `docker-compose.yml` after a syntax validation error.

### 2. Migrating the Express backend to MariaDB with parameterized queries
- Asked: How to replace the in-memory array with a `mysql2/promise` connection pool and prevent SQL injection.
- Got: Added `backend/src/db.js`, updated `server.js` to verify the database connection at startup, created `src/routes/categories.js` (`GET /categories`), rewrote `src/routes/products.js` using `?` placeholders and a `LEFT JOIN` with `categories` and `users`, and mapped `ER_NO_REFERENCED_ROW_2` to HTTP `400` in `app.js`.
- Changed or rejected: Installed missing `mysql2` and `dotenv` packages in `backend/` and created both `.env` files (excluded via `.gitignore`).

### 3. Reusing ProductForm and completing CRUD on the detail page
- Asked: How to support editing and deleting products from `/products/:id` and display joined category names across the UI.
- Got: Updated `ProductForm.jsx` to accept `initial`, `onSubmit`, `submitLabel`, `resetAfterSave`, and `showStockToggle`; rewrote `ProductDetailPage.jsx` with `Edit` (`detail-edit`) and `Delete` (`detail-delete`) actions; updated `ProductsPage.jsx`, `ProductCard.jsx`, `RoutinePage.jsx`, and `tw.json` to use `category_id` and `category_name`.
- Changed or rejected: Adjusted PowerShell single-quote escaping (`''`) when running CLI tests for SQL injection payloads.

## What I learned / what did not work
- Learned why Docker initialization scripts in `/docker-entrypoint-initdb.d` run only on an empty volume and how `docker compose down -v` resets the database to `schema.sql`.
- Understood how parameterized queries (`?`) isolate user input from SQL syntax and why MariaDB returns `BOOLEAN` columns as `0` or `1`, requiring explicit `Boolean(...)` mapping.
- Saw how making `ProductForm.jsx` reusable eliminated duplicate validation and form markup between creation and editing.
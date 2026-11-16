# Stage 8: AI log

## Tools
- Gemini

## Conversations
- https://gemini.google.com/app/1be88698ab0b8b6e (React Router setup, shared Layout, product detail page, CSS Modules)

## Key requests

### 1. Configuring React Router and Layout
- Asked: How to split BeautyStudio into multiple pages without page reloads while keeping the existing header, footer, and theme switcher.
- Got: Added `<BrowserRouter>` in `src/main.jsx`, defined the routes (`/`, `/products/:id`, `/despre`, `*`) in `src/App.jsx`, and moved the shared header (`NavLink` with `end` on `/`), theme toggle, `<Outlet />`, and footer into `src/components/Layout.jsx`.

### 2. Product detail, About, and 404 pages
- Asked: How to display individual product details on `/products/:id` and handle invalid IDs or unknown routes.
- Got: Added `fetchProduct(id)` in `src/api.js` and created `ProductDetailPage.jsx` using `useParams()` with loading and `404` error handling. Added `AboutPage.jsx` (`/despre`) in English and `NotFoundPage.jsx` (`*` with `data-testid="not-found"`).

### 3. Migrating styles to CSS Modules
- Asked: How to move component styles to CSS Modules while keeping the theme and automated `data-testid` attributes.
- Got: Renamed `App.css` to `src/index.css` (keeping only variables and shared classes), extracted constants to `src/constants.js`, and created `*.module.css` files for each component and page.
- Changed or rejected: Replaced `data-testid="item-title"` with `data-testid="item-link"` on the `<Link>` in `ProductCard.jsx` and replaced the outer `<label>` with a `<div>` so clicking the title navigates instead of toggling the checkbox.

## What I learned / what did not work
- Learned how `<Outlet />` renders nested routes and why `end` is needed on `<NavLink to="/">` so it is only active on the home page.
- Understood why `useParams()` returns strings and how `[id]` in `useEffect` reloads data when switching between products.
- Learned to avoid the `react-hooks/set-state-in-effect` ESLint rule by relying on the initial `loading = true` state.
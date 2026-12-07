# Stage 11: AI log

## Tools
- Gemini

## Conversations
- https://gemini.google.com/app/765259add4580739 (User authentication with JWT, password hashing, route protection, and per-user data isolation)

## Key requests

### 1. Setting up password hashing and multi-user demo accounts
- Asked: How to safely store user passwords in the database and prepare separate demo accounts for BeautyStudio.
- Got: Configured a strong JWT secret with a startup validation check, added `bcryptjs` password hashing, and updated the initial database seed with two demo users (`Ioana` and `Elena`) owning separate cosmetic collections.
- Changed or rejected: Generated a fresh bcrypt hash locally for my main demo account and reset the Docker database volume so the new user table initialized cleanly.

### 2. Securing the backend API and enforcing data ownership
- Asked: How to implement registration and login endpoints, protect private routes, and ensure users can only access their own products and analytics.
- Got: Added authentication endpoints (`register`, `login`, and session verification), middleware to validate Bearer tokens on every request, and updated all product and statistics queries to filter strictly by the authenticated user ID from the token.
- Changed or rejected: Tested the endpoints in PowerShell to confirm that accessing another user's product returns `404` instead of revealing its existence, and wrong credentials always return the same generic error message.

### 3. Building the authentication flow and protected pages in React
- Asked: How to manage login sessions in the frontend, automatically attach tokens to API requests, and redirect unauthenticated visitors.
- Got: Created a global authentication context, protected route wrappers for the private sections of BeautyStudio (collection, product details, routine, and analytics), sign-in and sign-up pages matching the app's design, and header controls showing the active user and logout button.
- Changed or rejected: Adjusted the terminal verification commands from Bash syntax to native PowerShell when testing API calls on Windows.

## What I learned / what did not work
- Understood why hashing passwords with `bcrypt` produces different results even for identical passwords due to automatic random salts, and why password hashes should never be sent back to the client.
- Learned that real security happens on the server by reading the user ID exclusively from the verified JWT rather than trusting client input, and why returning `404` for unauthorized items prevents leaking resource IDs.
- Saw how preserving the originally requested route during login redirects and verifying the saved token on page refresh creates a smooth user experience.
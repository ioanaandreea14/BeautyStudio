# Stage 7: AI log

## Tools
- Gemini

## Conversations
- https://gemini.google.com/app/ae1f57e2c782f3f7 (Controlled form and validation, saving changes to the API, automated testing setup)

## Key requests

### 1. Form with validation (`ProductForm.jsx`)
- **Asked:** How to build a controlled form that validates user input and prevents double-clicking.
- **Got:** Used `useState` (`value` + `onChange`) for the inputs, checked that the product name has 3–80 characters, and disabled the button while saving.
- **Changed or rejected:** Added `noValidate` to show custom errors on the page instead of browser popups, and cleared the form only after saving succeeded.

### 2. Saving changes to the server (`App.jsx` & `api.js`)
- **Asked:** How to save new products, stock toggles, and deletions in `db.json` so they stay after refresh.
- **Got:** Connected `handleAdd` (`POST`), `handleToggleStock` (`PATCH`), and `handleDeleteProduct` (`DELETE`) to `api.js`, updating the list only after the server responds.
- **Changed or rejected:** Removed duplicate imports in `App.jsx` and sent add errors back to the form.

### 3. Testing landmarks & layout
- **Asked:** How to prepare the app for automatic tests and place the form next to the list.
- **Got:** Added `tw.json` in the root folder, put `data-testid` attributes on the elements, and updated `App.css` to a two-column layout.

## What I learned / what did not work
- Updating the list with the server's response ensures the new item gets its real `id`.
- Clearing inputs only after `await` succeeds prevents losing typed text if the server is offline.
- `tw.json` and `data-testid` let automatic tests find inputs, buttons, and cards reliably.
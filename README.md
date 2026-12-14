# BeautyStudio
A web application to manage and organize your personal cosmetic products and skincare routine.
Designed for personal care enthusiasts to easily track stock levels and product usage.

## Data model
| Field       | Type         | Notes                                 |
|-------------|--------------|---------------------------------------|
| productName | text         | required, max 100 chars               |
| inStock     | boolean      | toggled from the list, default true   |
| targetArea  | fixed values | Face, Eyes, Body, Hair                |
| category    | relation     | Makeup, Skincare, Haircare, Body Care |
| user        | relation     | the owner of the item (from week 11)  |

Sample data used across all stages:
1. MAC Glow Play Blush, active, Face
2. NYX Ultimate Shadow Palette, done, Eyes
3. Kerastase Nutritive Mask, active, Hair

## How to run
Open `index.html` in a browser. No build step, no server.

## AI usage
| Tool   | Used for                                                   |
|--------|------------------------------------------------------------|
| Gemini | Initial HTML/CSS structure and layout guidance for Stage 1 |

Details per stage: see the `ai-log/` folder.

## Stage 2: data logic
Plain JavaScript, no DOM. `products.js` holds the array and the functions that read and change it. Results are printed in the browser console (F12).

## Stage 3: Vite and React project
The app now lives in `frontend/`, built with Vite. The data from stage 2
moved into the main component; the list is still printed raw.

## How to run
cd frontend
npm install
npm run dev
Then open the address printed in the terminal (http://localhost:5173).

## Stage 4: components
The list is rendered from the data, through two components:
- `ProductList` receives the whole array and renders one card per item
- `ProductCard` receives a single item through props and displays it

## Stage 5: local state and events
The list lives in React state. Checking and deleting work from the page,
and the counters in the header follow automatically. A button in the
header switches between light and dark mode. Changes are lost on refresh,
which is what stage 6 and stage 10 fix.

## Stage 6: data from a mock API
The list is served by json-server from `db.json`. The app fetches it on load
and shows a loading state and an error state.
npm run api # terminal 1, http://localhost:3001
npm run dev # terminal 2, http://localhost:5173

## Stage 7: form and validation
Tasks can be added from the page. The form is controlled and validated,
and every change (add, toggle, delete) goes to the API before it shows up
in the list.

## Stage 8: routing and detail page
Three pages behind React Router: the list, a detail page at `/products/:id`,
and an about page, plus a 404 page. Component styles moved to CSS Modules.

# Stage 9: own backend
json-server is gone. The API is an Express server in `backend/`, with REST
routes, server side validation and CORS. Data is still kept in memory and
resets on restart.

# How to run
cd backend & npm install & npm run dev # terminal 1, port 3001
cd frontend & npm ins

## Stage 10: MariaDB and full CRUD
MariaDB runs in Docker. Data lives in three tables, with foreign keys,
parameterized queries and a JOIN that brings the category name with every
task. Editing is done on the detail page.
cp .env.example .env
docker compose up -d

## Stage 11: authentication
Register and login with hashed passwords and JWT. Every task belongs to a
user, and the user id always comes from the token, never from the request
body. Demo accounts: ana@taskflow.local and bogdan@taskflow.local,
password parola123.

## Stage 12: Docker Compose
The whole app runs with one command: nginx serves the built frontend,
Node runs the API, MariaDB keeps the data.
cp .env.example .env
docker compose up --build
App: http://localhost:8080 · API: http://localhost:3001


## Status
- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: components rendered from data 
- [x] Stage 5: local state and events
- [x] Stage 6: loading data from a mock API
- [x] Stage 7: form and validation
- [x] Stage 8: routing and detail page
- [x] Stage 9: own backend with Express
- [x] Stage 10: MariaDB and full CRUD
- [x] Stage 11: authentication with JWT
- [x] Stage 12: Docker Compose
- [ ] Stage 13: final presentation

## Stage 1 Checklist
| ID    | Requirement                                          | Where (permalink)                                                                                                                                                                                                                                                            | How to check     |
|-------|------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|------------------|
| S1-R1 | README: description, fields, sample data, how to run | [README.md#L1-L20](https://github.com/ioanaandreea14/BeautyStudio/blob/465f66e0c2333f65ecb3a061c788cb7811a1226f/README.md?plain=1#L1-L20)                                                                                                                                    | read             |
| S1-R2 | AI usage section                                     | [README.md#L22-L27](https://github.com/ioanaandreea14/BeautyStudio/blob/465f66e0c2333f65ecb3a061c788cb7811a1226f/README.md?plain=1#L22-L27)                                                                                                                                  | read             |
| S1-R3 | AI log for stage 1                                   | [ai - log/etapa-01.md#L1-L24](https://github.com/ioanaandreea14/BeautyStudio/blob/465f66e0c2333f65ecb3a061c788cb7811a1226f/ai%20-%20log/etapa-01.md?plain=1#L1-L24)                                                                                                          | read             |
| S1-R4 | header, form (text + select), 3 cards with own data  | [index.html#L10-L66](https://github.com/ioanaandreea14/BeautyStudio/blob/465f66e0c2333f65ecb3a061c788cb7811a1226f/index.html#L10-L66)                                                                                                                                        | open the page    |
| S1-R5 | finished card looks different                        | [style.css#L151-L154](https://github.com/ioanaandreea14/BeautyStudio/blob/465f66e0c2333f65ecb3a061c788cb7811a1226f/style.css#L151-L154)                                                                                                                                      | look at the card |
| S1-R6 | 2 columns on desktop, 1 under 700px                  | [style.css#L60-L68](https://github.com/ioanaandreea14/BeautyStudio/blob/465f66e0c2333f65ecb3a061c788cb7811a1226f/style.css#L60-L68), [style.css#L187-L191](https://github.com/ioanaandreea14/BeautyStudio/blob/465f66e0c2333f65ecb3a061c788cb7811a1226f/style.css#L187-L191) | resize < 700px   |
| S1-R7 | visible focus, readable dark theme                   | [style.css#L182-L185](https://github.com/ioanaandreea14/BeautyStudio/blob/465f66e0c2333f65ecb3a061c788cb7811a1226f/style.css#L182-L185), [style.css#L21-L30](https://github.com/ioanaandreea14/BeautyStudio/blob/465f66e0c2333f65ecb3a061c788cb7811a1226f/style.css#L21-L30) | Tab; dark mode   |
| S1-R8 | commit "Stage 1" pushed                              | [Commit link](https://github.com/ioanaandreea14/BeautyStudio/commit/465f66e0c2333f65ecb3a061c788cb7811a1226f)                                                                                                                                                                | check commits    |

## Stage 2 Checklist
| ID    | Requirement                              | Where (permalink)                                                                                                                                                                        | How to check         |
|-------|------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------|
| S2-R1 | JS file linked, logs on page load        | [index.html#L71](https://github.com/ioanaandreea14/BeautyStudio/blob/46dbb272f69cf571dbda13b77b620c42b9f5c34f/index.html#L71)                                                            | open page, F12       |
| S2-R2 | 3+ items with id, name, state, tag       | [products.js#L1-L26](https://github.com/ioanaandreea14/BeautyStudio/blob/46dbb272f69cf571dbda13b77b620c42b9f5c34f/products.js#L1-L26)                                                    | read                 |
| S2-R3 | list, count, search, add, toggle, delete | [products.js#L30-L73](https://github.com/ioanaandreea14/BeautyStudio/blob/46dbb272f69cf571dbda13b77b620c42b9f5c34f/products.js#L30-L73)                                                  | console output       |
| S2-R4 | add rejects empty name and invalid tag   | [products.js#L50-L58](https://github.com/ioanaandreea14/BeautyStudio/blob/e2f8aeae7d19340fd0e88c0a6d00bdc8c1738cc6/products.js#L50-L58)                                                  | last 2 console lines |
| S2-R5 | original array unchanged after add       | [products.js#L88](https://github.com/ioanaandreea14/BeautyStudio/blob/e2f8aeae7d19340fd0e88c0a6d00bdc8c1738cc6/products.js#L88)                                                          | console line         |
| S2-R6 | README Stage 2 section + AI log          | [README.md](https://github.com/ioanaandreea14/BeautyStudio/blob/main/README.md), [ai-log/etapa-02.md](https://github.com/ioanaandreea14/BeautyStudio/blob/main/ai%20-%20log/etapa-02.md) | read                 |
| S2-R7 | commit "Stage 2" pushed                  | [Commit link](https://github.com/ioanaandreea14/BeautyStudio/commit/46dbb272f69cf571dbda13b77b620c42b9f5c34f)                                                                            | commit history       |

## Stage 3 Checklist
| ID    | Requirement                             | Where (permalink)                                                                                                                                                                                                                                          | How to check             |
|-------|-----------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|--------------------------|
| S3-R1 | npm run dev starts without errors       | [frontend/package.json](https://github.com/ioanaandreea14/BeautyStudio/blob/main/frontend/package.json)                                                                                                                                                    | npm install, npm run dev |
| S3-R2 | app name and counter computed from data | [frontend/src/App.jsx#L25-L39](https://github.com/ioanaandreea14/BeautyStudio/blob/febe935887d3f3e16d7763a53bf0eaae66e5d7ae/frontend/src/App.jsx#L28-L50)                                                                                                  | edit data, save          |
| S3-R3 | data from README, not from the example  | [frontend/src/App.jsx#L1-L23](https://github.com/ioanaandreea14/BeautyStudio/blob/febe935887d3f3e16d7763a53bf0eaae66e5d7ae/frontend/src/App.jsx#L1-L26)                                                                                                    | compare with README      |
| S3-R4 | stage 1 styles reused                   | [frontend/src/App.css](https://github.com/ioanaandreea14/BeautyStudio/blob/febe935887d3f3e16d7763a53bf0eaae66e5d7ae/frontend/src/App.css)                                                                                                                  | look at the page         |
| S3-R5 | node_modules ignored, build passes      | [frontend/.gitignore](https://github.com/ioanaandreea14/BeautyStudio/blob/febe935887d3f3e16d7763a53bf0eaae66e5d7ae/frontend/.gitignore)                                                                                                                    | npm run build            |
| S3-R6 | README Stage 3 section + AI log         | [README.md](https://github.com/ioanaandreea14/BeautyStudio/blob/febe935887d3f3e16d7763a53bf0eaae66e5d7ae/README.md), [ai-log/etapa-03.md](https://github.com/ioanaandreea14/BeautyStudio/blob/febe935887d3f3e16d7763a53bf0eaae66e5d7ae/ai-log/etapa-03.md) | read                     |
| S3-R7 | commit "Stage 3" pushed                 | [Commit link](https://github.com/ioanaandreea14/BeautyStudio/commit/febe935887d3f3e16d7763a53bf0eaae66e5d7ae)                                                                                                                                              | commit history           |

### Stage 4 Checklist

| ID    | Requirement                         | Where (permalink)                                                                                                                                                                                                                                          | How to check      |
|-------|-------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------|
| S4-R1 | 2+ components in `src/components/`  | [frontend/src/components/](https://github.com/ioanaandreea14/BeautyStudio/tree/main/frontend/src/components)                                                                                                                                               | open folder       |
| S4-R2 | card receives data through props    | [ProductCard.jsx#L10](https://github.com/ioanaandreea14/BeautyStudio/blob/0d5853dc9fe8a4b59a01805a06cf3178df898343/frontend/src/components/ProductCard.jsx#L10)                                                                                            | read              |
| S4-R3 | map + key={id}, no console warnings | [ProductList.jsx#L10-L14](https://github.com/ioanaandreea14/BeautyStudio/blob/0d5853dc9fe8a4b59a01805a06cf3178df898343/frontend/src/components/ProductList.jsx#L10-L14)                                                                                    | F12, Console      |
| S4-R4 | message for empty list              | [ProductList.jsx#L5-L7](https://github.com/ioanaandreea14/BeautyStudio/blob/0d5853dc9fe8a4b59a01805a06cf3178df898343/frontend/src/components/ProductList.jsx#L5-L7)                                                                                        | set array to `[]` |
| S4-R5 | state changes the card look         | [ProductCard.jsx#L12](https://github.com/ioanaandreea14/BeautyStudio/blob/0d5853dc9fe8a4b59a01805a06cf3178df898343/frontend/src/components/ProductCard.jsx#L12)                                                                                            | toggle `inStock`  |
| S4-R6 | README Stage 4 section + AI log     | [README.md](https://github.com/ioanaandreea14/BeautyStudio/blob/0d5853dc9fe8a4b59a01805a06cf3178df898343/README.md), [ai-log/etapa-04.md](https://github.com/ioanaandreea14/BeautyStudio/blob/0d5853dc9fe8a4b59a01805a06cf3178df898343/ai-log/etapa-04.md) | read              |
| S4-R7 | commit "Stage 4" pushed             | [Commit Link](https://github.com/ioanaandreea14/BeautyStudio/commit/0d5853dc9fe8a4b59a01805a06cf3178df898343)                                                                                                                                              | commit history    |

### Stage 5 Checklist

| ID    | Requirement | Where (permalink)                                                                                                                                                                                                                                                                                                     | How to check |
|-------|---|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---|
| S5-R1 | list kept in useState, in App | [App.jsx#L40](https://github.com/ioanaandreea14/BeautyStudio/blob/a39a212dc4043d54702c1394be2ff85c85c24e2c/frontend/src/App.jsx#L40)                                                                                                                                                                                  | read |
| S5-R2 | toggling changes state and card look | [App.jsx#L46-L52](https://github.com/ioanaandreea14/BeautyStudio/blob/a39a212dc4043d54702c1394be2ff85c85c24e2c/frontend/src/App.jsx#L46-L52), [ProductCard.jsx#L14-L18](https://github.com/ioanaandreea14/BeautyStudio/blob/a39a212dc4043d54702c1394be2ff85c85c24e2c/frontend/src/components/ProductCard.jsx#L14-L18) | click a checkbox |
| S5-R3 | delete removes the item | [App.jsx#L55-L59](https://github.com/ioanaandreea14/BeautyStudio/blob/a39a212dc4043d54702c1394be2ff85c85c24e2c/frontend/src/App.jsx#L55-L59), [ProductCard.jsx#31-L37](https://github.com/ioanaandreea14/BeautyStudio/blob/a39a212dc4043d54702c1394be2ff85c85c24e2c/frontend/src/components/ProductCard.jsx#L31-L37)  | click Delete |
| S5-R4 | header counter derived, not in state | [App.jsx#L69](https://github.com/ioanaandreea14/BeautyStudio/blob/a39a212dc4043d54702c1394be2ff85c85c24e2c/frontend/src/App.jsx#L69)                                                                                                                                                                                  | toggle stock/delete, watch header |
| S5-R5 | immutable updates (no push, splice) | [App.jsx#L46-L59](https://github.com/ioanaandreea14/BeautyStudio/blob/a39a212dc4043d54702c1394be2ff85c85c24e2c/frontend/src/App.jsx#L46-L59)                                                                                                                                                                          | read |
| S5-R6 | light/dark toggle: state + data-theme on html | [App.jsx#L62-L66](https://github.com/ioanaandreea14/BeautyStudio/blob/a39a212dc4043d54702c1394be2ff85c85c24e2c/frontend/src/App.jsx#L62-L66), [App.css#L35-L42](https://github.com/ioanaandreea14/BeautyStudio/blob/a39a212dc4043d54702c1394be2ff85c85c24e2c/frontend/src/App.css#L35-L42)                            | click theme button |
| S5-R7 | no console warnings; README + AI log | [README.md](https://github.com/ioanaandreea14/BeautyStudio/blob/a39a212dc4043d54702c1394be2ff85c85c24e2c/README.md), [ai-log/etapa-05.md](https://github.com/ioanaandreea14/BeautyStudio/blob/a39a212dc4043d54702c1394be2ff85c85c24e2c/ai-log/etapa-05.md)                                                            | F12, Console |
| S5-R8 | commit "Stage 5" pushed | [Commit Link](https://github.com/ioanaandreea14/BeautyStudio/commit/a39a212dc4043d54702c1394be2ff85c85c24e2c)                                                                                                                                                                                                         | commit history |

### Stage 6 Checklist

| ID    | Requirement                          | Where (permalink)                                                                                                                                                                                                                                                                | How to check                                                   |
|-------|--------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------|
| S6-R1 | npm run api starts, route shows JSON | [package.json#L11](https://github.com/ioanaandreea14/BeautyStudio/blob/f4aafd24bc58945f8655ea439e51b3c28a15d8ee/frontend/package.json#L11), [db.json#L1-L9](https://github.com/ioanaandreea14/BeautyStudio/blob/f4aafd24bc58945f8655ea439e51b3c28a15d8ee/frontend/db.json#L1-L9) | open http://localhost:3001/products                            |
| S6-R2 | data no longer in React code         | [App.jsx#L11](https://github.com/ioanaandreea14/BeautyStudio/blob/f4aafd24bc58945f8655ea439e51b3c28a15d8ee/frontend/src/App.jsx#L11)                                                                                                                                             | read (`useState([])`)                                          |
| S6-R3 | loading message while waiting        | [App.jsx#L113](https://github.com/ioanaandreea14/BeautyStudio/blob/f4aafd24bc58945f8655ea439e51b3c28a15d8ee/frontend/src/App.jsx#L113)                                                                                                                                           | run `npx json-server --watch db.json --port 3001 --delay 4000` |
| S6-R4 | error message when API is down       | [App.jsx#L110-L114](https://github.com/ioanaandreea14/BeautyStudio/blob/f4aafd24bc58945f8655ea439e51b3c28a15d8ee/frontend/src/App.jsx#L115-L119)                                                                                                                                 | stop `npm run api`, refresh                                    |
| S6-R5 | fetch only in api.js, URL from env   | [api.js#L3-L9](https://github.com/ioanaandreea14/BeautyStudio/blob/f4aafd24bc58945f8655ea439e51b3c28a15d8ee/frontend/src/api.js#L3-L9), [.env.example#L2](https://github.com/ioanaandreea14/BeautyStudio/blob/f4aafd24bc58945f8655ea439e51b3c28a15d8ee/frontend/.env.example#L2) | search repository for `fetch`                                  |
| S6-R6 | README Stage 6 section + AI log      | [README.md](https://github.com/ioanaandreea14/BeautyStudio/blob/f4aafd24bc58945f8655ea439e51b3c28a15d8ee/README.md), [ai-log/etapa-06.md](https://github.com/ioanaandreea14/BeautyStudio/blob/f4aafd24bc58945f8655ea439e51b3c28a15d8ee/ai-log/etapa-06.md)                       | read                                                           |
| S6-R7 | commit "Stage 6" pushed              | [Commit Link](https://github.com/ioanaandreea14/BeautyStudio/commit/f4aafd24bc58945f8655ea439e51b3c28a15d8ee)                                                                                                                                                                    | commit history                                                 |

### Stage 7 Checklist

| ID    | Requirement                                                 | Where (permalink)                                                                                                                                                                                                                                                                                 | How to check                      |
|-------|-------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------|
| S7-R1 | controlled form: `value` + `onChange` on every field        | [ProductForm.jsx#L56-L117](https://github.com/ioanaandreea14/BeautyStudio/blob/980993ee59877e97daf8b0218894e400d75ef1bc/frontend/src/components/ProductForm.jsx#L56-L117)                                                                                                                         | read                              |
| S7-R2 | empty title shows an error, nothing is sent                 | [ProductForm.jsx#L15-L25](https://github.com/ioanaandreea14/BeautyStudio/blob/980993ee59877e97daf8b0218894e400d75ef1bc/frontend/src/components/ProductForm.jsx#L15-L25)                                                                                                                           | submit empty, watch Network       |
| S7-R3 | added item shows in the list and survives refresh           | [App.jsx#L45-L48](https://github.com/ioanaandreea14/BeautyStudio/blob/980993ee59877e97daf8b0218894e400d75ef1bc/frontend/src/App.jsx#L45-L48), [api.js#L26-L31](https://github.com/ioanaandreea14/BeautyStudio/blob/980993ee59877e97daf8b0218894e400d75ef1bc/frontend/src/api.js#L26-L31)          | add, refresh                      |
| S7-R4 | toggle and delete survive refresh                           | [App.jsx#L50-L73](https://github.com/ioanaandreea14/BeautyStudio/blob/980993ee59877e97daf8b0218894e400d75ef1bc/frontend/src/App.jsx#L50-L73)                                                                                                                                                      | toggle/delete, refresh            |
| S7-R5 | button disabled while sending, form cleared only on success | [ProductForm.jsx#L27-L54](https://github.com/ioanaandreea14/BeautyStudio/blob/980993ee59877e97daf8b0218894e400d75ef1bc/frontend/src/components/ProductForm.jsx#L27-L54)                                                                                                                           | --delay 3000; stop API and submit |
| S7-R6 | `tw.json` and the `data-testid` attributes from table 7.3   | [tw.json](https://github.com/ioanaandreea14/BeautyStudio/blob/980993ee59877e97daf8b0218894e400d75ef1bc/frontend/tw.json), [ProductCard.jsx#L10-L61](https://github.com/ioanaandreea14/BeautyStudio/blob/980993ee59877e97daf8b0218894e400d75ef1bc/frontend/src/components/ProductCard.jsx#L10-L61) | querySelectorAll in the console   |
| S7-R7 | README Stage 7 section + AI log                             | [README.md](https://github.com/ioanaandreea14/BeautyStudio/blob/980993ee59877e97daf8b0218894e400d75ef1bc/README.md), [ai-log/etapa-07.md](https://github.com/ioanaandreea14/BeautyStudio/blob/980993ee59877e97daf8b0218894e400d75ef1bc/ai-log/etapa-07.md)                                        | read                              |
| S7-R8 | commit `"Stage 7"` pushed                                   | [Comit link](https://github.com/ioanaandreea14/BeautyStudio/commit/980993ee59877e97daf8b0218894e400d75ef1bc)                                                                                                                                                                                      | commit history                    |

### Stage 8 Checklist

| ID    | Requirement                                                                    | Where (permalink)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | How to check                            |
|-------|--------------------------------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------|
| S8-R1 | header navigation changes page without reload                                  | [App.jsx#L10-L17](https://github.com/ioanaandreea14/BeautyStudio/blob/344323bcfb24bfe2ff29d1bdf339a364b1881a6e/frontend/src/App.jsx#L10-L17), [Layout.jsx#L31-L38](https://github.com/ioanaandreea14/BeautyStudio/blob/344323bcfb24bfe2ff29d1bdf339a364b1881a6e/frontend/src/components/Layout.jsx#L31-L38)                                                                                                                                                                                                                                                                                                                  | click links, watch Network              |
| S8-R2 | click on an item opens its detail page                                         | [ProductCard.jsx#L24-L30](https://github.com/ioanaandreea14/BeautyStudio/blob/344323bcfb24bfe2ff29d1bdf339a364b1881a6e/frontend/src/components/ProductCard.jsx#L24-L30), [ProductDetailPage.jsx](https://github.com/ioanaandreea14/BeautyStudio/blob/344323bcfb24bfe2ff29d1bdf339a364b1881a6e/frontend/src/pages/ProductDetailPage.jsx)                                                                                                                                                                                                                                                                                      | click a title                           |
| S8-R3 | refresh on the detail URL works; missing id shows an error                     | [ProductDetailPage.jsx#L7-L58](https://github.com/ioanaandreea14/BeautyStudio/blob/344323bcfb24bfe2ff29d1bdf339a364b1881a6e/frontend/src/pages/ProductDetailPage.jsx#L7-L58)                                                                                                                                                                                                                                                                                                                                                                                                                                                 | refresh /products/1, open /products/999 |
| S8-R4 | unknown URL shows the app 404 page                                             | [App.jsx#L15](https://github.com/ioanaandreea14/BeautyStudio/blob/344323bcfb24bfe2ff29d1bdf339a364b1881a6e/frontend/src/App.jsx#L15) (path="*"), [NotFoundPage.jsx](https://github.com/ioanaandreea14/BeautyStudio/blob/344323bcfb24bfe2ff29d1bdf339a364b1881a6e/frontend/src/pages/NotFoundPage.jsx)                                                                                                                                                                                                                                                                                                                        | open /ceva                              |
| S8-R5 | each component has its `.module.css`; `index.css` only shared styles           | [src/components](https://github.com/ioanaandreea14/BeautyStudio/tree/344323bcfb24bfe2ff29d1bdf339a364b1881a6e/frontend/src/components), [src/pages](https://github.com/ioanaandreea14/BeautyStudio/tree/344323bcfb24bfe2ff29d1bdf339a364b1881a6e/frontend/src/pages), [index.css](https://github.com/ioanaandreea14/BeautyStudio/blob/344323bcfb24bfe2ff29d1bdf339a364b1881a6e/frontend/src/index.css)                                                                                                                                                                                                                       | read                                    |
| S8-R6 | `data-testid` attributes from tables 7.3 and 8.2; detail route `/products/:id` | [Layout.jsx](https://github.com/ioanaandreea14/BeautyStudio/blob/344323bcfb24bfe2ff29d1bdf339a364b1881a6e/frontend/src/components/Layout.jsx), [ProductCard.jsx](https://github.com/ioanaandreea14/BeautyStudio/blob/344323bcfb24bfe2ff29d1bdf339a364b1881a6e/frontend/src/components/ProductCard.jsx), [ProductDetailPage.jsx](https://github.com/ioanaandreea14/BeautyStudio/blob/344323bcfb24bfe2ff29d1bdf339a364b1881a6e/frontend/src/pages/ProductDetailPage.jsx), [NotFoundPage.jsx](https://github.com/ioanaandreea14/BeautyStudio/blob/344323bcfb24bfe2ff29d1bdf339a364b1881a6e/frontend/src/pages/NotFoundPage.jsx) | querySelector in the console            |
| S8-R7 | README Stage 8 section + AI log                                                | [README.md](https://github.com/ioanaandreea14/BeautyStudio/blob/344323bcfb24bfe2ff29d1bdf339a364b1881a6e/README.md), [ai-log/etapa-08.md](https://github.com/ioanaandreea14/BeautyStudio/blob/344323bcfb24bfe2ff29d1bdf339a364b1881a6e/ai-log/etapa-08.md)                                                                                                                                                                                                                                                                                                                                                                   | read                                    |
| S8-R8 | commit "Stage 8" pushed                                                        | [commit link](https://github.com/ioanaandreea14/BeautyStudio/commit/344323bcfb24bfe2ff29d1bdf339a364b1881a6e)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | commit history                          |

### Stage 9 Checklist

| ID    | Requirement                                        | Where (permalink)                                                                                                                                                                                                                                                                                   | How to check                  |
|-------|----------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------|
| S9-R1 | `npm run dev` in `backend/` starts the API on 3001 | [backend/package.json#L8-L9](https://github.com/ioanaandreea14/BeautyStudio/blob/34da9ebf7da5b70e356860580d94c9a9364d32ce/backend/package.json#L8-L9), [server.js#L1-L7](https://github.com/ioanaandreea14/BeautyStudio/blob/34da9ebf7da5b70e356860580d94c9a9364d32ce/backend/src/server.js#L1-L7)  | run it, open `/health`        |
| S9-R2 | all five routes answer with the right codes        | [products.js#L135-L180](https://github.com/ioanaandreea14/BeautyStudio/blob/34da9ebf7da5b70e356860580d94c9a9364d32ce/backend/src/routes/products.js#L135-L180)                                                                                                                                      | curl commands from README     |
| S9-R3 | invalid data returns 400 with a clear message      | [validation.js#L10-L87](https://github.com/ioanaandreea14/BeautyStudio/blob/34da9ebf7da5b70e356860580d94c9a9364d32ce/backend/src/validation.js#L10-L87)                                                                                                                                             | POST with empty `productName` |
| S9-R4 | React app works with `json-server` removed         | [frontend/package.json](https://github.com/ioanaandreea14/BeautyStudio/blob/34da9ebf7da5b70e356860580d94c9a9364d32ce/frontend/package.json), [api.js#L1-L19](https://github.com/ioanaandreea14/BeautyStudio/blob/34da9ebf7da5b70e356860580d94c9a9364d32ce/frontend/src/api.js#L1-L19)               | stop everything but backend   |
| S9-R5 | no CORS errors in the browser console              | [app.js#L8](https://github.com/ioanaandreea14/BeautyStudio/blob/34da9ebf7da5b70e356860580d94c9a9364d32ce/backend/src/app.js#L8)                                                                                                                                                                     | open console                  |
| S9-R6 | README Stage 9 section + AI log                    | [README.md](https://github.com/ioanaandreea14/BeautyStudio/blob/34da9ebf7da5b70e356860580d94c9a9364d32ce/README.md), [ai-log/etapa-09.md](https://github.com/ioanaandreea14/BeautyStudio/blob/34da9ebf7da5b70e356860580d94c9a9364d32ce/ai-log/etapa-09.md)                                          | read                          |
| S9-R7 | commit "Stage 9" pushed                            | [Commit link](https://github.com/ioanaandreea14/BeautyStudio/commit/e2439cd07e9613b06e456fed512ef39521decb47)                                                                                                                                                                                       | commit history                |

### Stage 10 Checklist

| ID     | Requirement                                     | Where (permalink)                                                                                                                                                                                                                                          | How to check               |
|--------|-------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------|
| S10-R1 | three tables with primary and foreign keys      | [database/schema.sql#L17-L45](https://github.com/ioanaandreea14/BeautyStudio/blob/9f1679de383ef46f155ee0972234c42fb0a3c27a/database/schema.sql#L17-L45)                                                                                                    | read                       |
| S10-R2 | data survives server and container restart      | [docker-compose.yml#L17-L30](https://github.com/ioanaandreea14/BeautyStudio/blob/9f1679de383ef46f155ee0972234c42fb0a3c27a/docker-compose.yml#L17-L30) (volume)                                                                                             | restart, refresh           |
| S10-R3 | list shows the category name via JOIN           | [backend/src/routes/products.js#L11-L26](https://github.com/ioanaandreea14/BeautyStudio/blob/9f1679de383ef46f155ee0972234c42fb0a3c27a/backend/src/routes/products.js#L11-L26) (`SELECT_PRODUCT`)                                                           | open the list              |
| S10-R4 | add, edit, toggle, delete from the UI           | [frontend/src/pages/ProductDetailPage.jsx#L49-L178](https://github.com/ioanaandreea14/BeautyStudio/blob/9f1679de383ef46f155ee0972234c42fb0a3c27a/frontend/src/pages/ProductDetailPage.jsx#L49-L178)                                                        | try each                   |
| S10-R5 | no SQL built from client values                 | [backend/src/routes/products.js#L132-L205](https://github.com/ioanaandreea14/BeautyStudio/blob/9f1679de383ef46f155ee0972234c42fb0a3c27a/backend/src/routes/products.js#L132-L205)                                                                          | search for `${` in queries |
| S10-R6 | `.env` not on GitHub, app user is not root      | [.gitignore](https://github.com/ioanaandreea14/BeautyStudio/blob/9f1679de383ef46f155ee0972234c42fb0a3c27a/.gitignore), [backend/.env.example](https://github.com/ioanaandreea14/BeautyStudio/blob/9f1679de383ef46f155ee0972234c42fb0a3c27a/.env.example)   | repo file list             |
| S10-R7 | `compose up` starts the DB, `down -v` resets it | [docker-compose.yml](https://github.com/ioanaandreea14/BeautyStudio/blob/9f1679de383ef46f155ee0972234c42fb0a3c27a/docker-compose.yml)                                                                                                                      | run both                   |
| S10-R8 | README Stage 10 section + AI log                | [README.md](https://github.com/ioanaandreea14/BeautyStudio/blob/9f1679de383ef46f155ee0972234c42fb0a3c27a/README.md), [ai-log/etapa-10.md](https://github.com/ioanaandreea14/BeautyStudio/blob/9f1679de383ef46f155ee0972234c42fb0a3c27a/ai-log/etapa-10.md) | read                       |
| S10-R9 | commit "Stage 10" pushed                        | [Commit link](https://github.com/ioanaandreea14/BeautyStudio/commit/9f1679de383ef46f155ee0972234c42fb0a3c27a)                                                                                                                                              | commit history             |

### Stage 11 Checklist

| ID     | Requirement                                                             | Where (permalink)                                                                                                                                                                                                                                                                                                          | How to check                                       |
|--------|-------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------------|
| S11-R1 | register creates an account; password stored only as a bcrypt hash      | [backend/src/routes/auth.js#L27-L55](https://github.com/ioanaandreea14/BeautyStudio/blob/93086663bd085668b3290da03fb5492c36f04b5a/backend/src/routes/auth.js#L27-L55)                                                                                                                                                      | `SELECT parola_hash FROM users`                    |
| S11-R2 | wrong login returns 401 with a message that does not say what was wrong | [backend/src/routes/auth.js#L58-L75](https://github.com/ioanaandreea14/BeautyStudio/blob/93086663bd085668b3290da03fb5492c36f04b5a/backend/src/routes/auth.js#L58-L75)                                                                                                                                                      | wrong password, unknown email                      |
| S11-R3 | protected route returns 401 without token                               | [backend/src/app.js#L20](https://github.com/ioanaandreea14/BeautyStudio/blob/93086663bd085668b3290da03fb5492c36f04b5a/backend/src/app.js#L20), [backend/src/middleware/auth.js#L4-L20](https://github.com/ioanaandreea14/BeautyStudio/blob/93086663bd085668b3290da03fb5492c36f04b5a/backend/src/middleware/auth.js#L4-L20) | `curl` without header                              |
| S11-R4 | two users see different lists                                           | [backend/src/routes/products.js#L132-L138](https://github.com/ioanaandreea14/BeautyStudio/blob/93086663bd085668b3290da03fb5492c36f04b5a/backend/src/routes/products.js#L132-L138) (`req.user.id`)                                                                                                                          | log in as Ioana, then Elena                        |
| S11-R5 | another user's item gives 404 on read, update and delete                | [backend/src/routes/products.js#L45-L59](https://github.com/ioanaandreea14/BeautyStudio/blob/93086663bd085668b3290da03fb5492c36f04b5a/backend/src/routes/products.js#L45-L59) (`loadProduct`)                                                                                                                              | `curl` with Ioana's token on Elena's id            |
| S11-R6 | `user_id` comes only from `req.user.id`                                 | [backend/src/routes/products.js#L7-L205](https://github.com/ioanaandreea14/BeautyStudio/blob/93086663bd085668b3290da03fb5492c36f04b5a/backend/src/routes/products.js#L7-L205)                                                                                                                                              | search for `DEMO_USER_ID`, `req.body.user_id`      |
| S11-R7 | refresh keeps the session, logout closes it                             | [frontend/src/auth/AuthContext.jsx#L11-L25](https://github.com/ioanaandreea14/BeautyStudio/blob/93086663bd085668b3290da03fb5492c36f04b5a/frontend/src/auth/AuthContext.jsx#L11-L25)                                                                                                                                        | refresh, then Logout                               |
| S11-R8 | README Stage 11 section + AI log                                        | [README.md](https://github.com/ioanaandreea14/BeautyStudio/blob/93086663bd085668b3290da03fb5492c36f04b5a/README.md), [ai-log/etapa-11.md](https://github.com/ioanaandreea14/BeautyStudio/blob/93086663bd085668b3290da03fb5492c36f04b5a/ai-log/etapa-11.md)                                                                 | read                                               |
| S11-R9 | commit "Stage 11" pushed                                                | [Commit link](https://github.com/ioanaandreea14/BeautyStudio/commit/93086663bd085668b3290da03fb5492c36f04b5a)                                                                                                                                                                                                              | commit history                                     |



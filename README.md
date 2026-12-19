# Stensamleren

Stensamleren (The Rock Collector) is a web app for rock collectors who want to document their finds with photos, dates, categories, notes and find spots. The user interface is in Danish.

**Live:** <https://stensamler.katarinakrogh.dk>

**Backend:** <https://github.com/kabskov/the-collector>

**API:** <https://katarinakrogh.dk/api/v1>

## Features
- Register and log in (JWT)
- Create, view, edit and delete your own finds
- Choose one or more categories per find
- Photo via link (e.g. from Imgur), with a fallback image if the link is broken
- Add or change the find spot after a find has been created
- Light/dark theme

## Tech stack
React, Vite, React Router, CSS Modules. Backend: Javalin, JPA/Hibernate, PostgreSQL.

## Routes
| Route | Page | Login required |
|---|---|---|
| `/` | Login | No |
| `/users/register` | Register user | No |
| `/users/:userId` | Dashboard | Yes |
| `/users/:userId/finds` | My finds | Yes |
| `/users/:userId/finds/:findId` | Find details | Yes |
| `/users/:userId/new-find` | Create find | Yes |
| `/users/:userId/finds/:findId/edit` | Edit find | Yes |

## Getting started
1. `npm install`
2. Create `.env.development` with `VITE_API_URL=<backend URL>`
3. `npm run dev`

## Project structure
- `auth/`: login form, AuthContext/provider and `ProtectedRoute`
- `categories/`: category context, picker and badge
- `finds/`: components for listing, showing and editing finds, plus the `useFind` hook
- `pages/`: one component per route
- `shared/`: layout, theme toggle, `ErrorBanner`, `ErrorBoundary` and shared styles
- `users/`: user registration form
- `util/`: `fetchData`, date formatting and image fallback handler

## Authentication
Login returns a JWT, which is stored in `localStorage`. `fetchData` sends it as `Authorization: Bearer`. `ProtectedRoute` guards the pages, and expired tokens are removed automatically.

The token is valid for 1 hour. When it expires, it is removed and the user has to log in again.

## Error handling
- **Network and HTTP errors:** `fetchData` translates status codes into Danish messages, and the pages show them in `ErrorBanner`.
- **Render errors:** `ErrorBoundary` wraps `<Outlet />` in `Layout`.
- **Routing errors:** `NotFoundPage`.

The backend returns errors as `{ "status": 404, "msg": "..." }`. `fetchData` uses the status code to choose a Danish message for the user and logs the English `msg` to the console.

## Deployment

The frontend is built into static files and served by Caddy on a DigitalOcean Droplet. The backend runs as a separate service: it is a Docker container, built by its own GitHub Actions workflow, pushed to Docker Hub and updated on the Droplet by Watchtower.

**Pipeline (frontend):**
1. A push (or merge) to `main` triggers a GitHub Actions workflow.
2. The workflow runs `npm ci` and `npm run build`, which produces the `dist/` folder.
3. `dist/` is synced to the Droplet with `rsync` over SSH (the key and server IP are stored as GitHub secrets).
4. Caddy serves the files from the mounted site directory over HTTPS on a subdomain. Caddy is configured with `try_files {path} /index.html`, so React Router routes also work when the page is reloaded.

**Environment:** `VITE_API_URL` is set in `.env.development` and `.env.production`. Both point to the deployed backend (`https://katarinakrogh.dk/api/v1`), since the backend is not run locally during development. To use a local backend, change the value in `.env.development`. Vite embeds the value at build time, so the app has to be rebuilt to change it. The values are public and contain no secrets.

**CORS:** The backend uses Javalin's CORS plugin and allows requests from any origin. Preflight (`OPTIONS`) requests are let through before authentication, so the browser's check succeeds. The actual requests still require a valid JWT.

## Known limitations
- Photos are external links, so they can disappear. There is no image upload.
- Find ids in the URLs are global (shared by all users), so one user's finds can have ids like 1, 2 and 5.

## Credits
Placeholder image: Eva Bronzini, Pexels.
# AGENTS.md

Course project ("Software Development Skills - Fullstack"): a workout tracker.

## Layout (not a monorepo)

Three isolated areas, each with its own `package.json`, no workspaces, no cross-deps:
- `project/backend/` — Express 5 + Mongoose 9 REST API (the real app)
- `project/frontend/` — React 19 + Vite 8 SPA (the real app)
- `exercises/` — 6 standalone course exercises (expressjs, json-server, mern, nodejs, react-quickstart, react-tic-tac-toe). Unrelated to the app; **no `node_modules` installed** in any of them.

`project/package.json` is an untouched `npm init` stub (`"type": "commonjs"`, failing `test` script). Ignore it; real commands live in `backend/` and `frontend/`.

## Commands

Backend (`project/backend/`) — ESM (`"type": "module"`):
- `npm run dev` — nodemon, port 3000
- `npm start` — same without nodemon

Frontend (`project/frontend/`):
- `npm run dev` — Vite, port **8000** hardcoded in `vite.config.js`
- `npm run lint` — `eslint .` (only the frontend is linted; backend has no lint config)

Run each from its own directory. They are not orchestrated — `.zed/tasks.json` only has a "run backend" task.

## Setup gotchas

- **`project/backend/.env` is gitignored and must exist.** Both scripts pass Node's native `--env-file=.env`, which hard-fails with `not found` (exit 9) if the file is missing. An *empty* `.env` is fine — create with `touch .env` if the backend won't boot.
- No `.env.example` anywhere. The checked-out `.env` is 0 bytes, so the in-code fallbacks are always what run: `SECRET || "peanuts"` (`src/auth.js:62`, `src/authorize.js:10`) and `mongodb://localhost:27017/testdb` (`index.js:12`).
- Don't expand use of the `"peanuts"` JWT secret; it is committed in `exercises/mern/backend/.env` too.
- MongoDB is expected on `localhost:27017`. In this environment it is already running and `mongosh` is available (no `mongod` binary — you cannot restart it).

## No tests, no CI

No test files, framework, or scripts anywhere (`project/package.json`'s `test` is the default failing stub). No `.github/`, no CI, no pre-commit hooks. Don't look for a way to run tests; verify by booting the servers.

## Lint baseline is red

`npm run lint` currently fails with one pre-existing error unrelated to your change:
`src/pages/History.jsx:1 'Link' is defined but never used`. Don't assume your edit caused it, and don't expect a clean baseline.

## Backend conventions

- One router per resource in `src/`, mounted in `index.js` under `/api/*`: `/api/auth`, `/api/workout`, `/api/exercise`.
- **Nothing throws.** Handlers uniformly `return response.status(n).send({ message })`. The 4-arg `handleError` in `src/error.js` is a fallback for unhandled rejections, and it returns `error.stack` unless `NODE_ENV=production` — don't rely on it for normal control flow.
- **Auth is a cookie, not a header.** `src/authorize.js` reads `request.cookies.token`; `POST /api/auth/login` sets it `httpOnly`, **`secure: true`**, `sameSite: "lax"`. Every frontend `fetch` must pass `credentials: "include"`, and CORS is pinned to `origin: "http://localhost:8000"` with `credentials: true` — change the port and logins break.
- Exercises are an array of strings on the `User` document. `src/models/Exercises.js` is dead code — nothing imports it.
- `Workout` stores `trainee` (ObjectId) plus `sets[]` of `{exercise, reps, rest}`, with an **async** schema `validate` on `exercise` that looks the exercise up on the owning user. Timestamps are on, so `createdAt` drives the History page.
- `user.save()` in `src/exercise.js` is intentionally not awaited (existing pattern).
- New users are seeded with a hardcoded exercise list at registration (`src/auth.js:24`).

## Frontend conventions

- **React 19 context-as-provider:** `App.jsx` renders `<AuthContext value={user}>`, not `<AuthContext.Provider>`. Keep that form; `AuthContext.jsx` is just `createContext(null)` with no provider component.
- Base URL lives in `src/constants.js` (renamed from `config.js`) as `base_url: "http://localhost:3000"`. Nothing proxies through Vite.
- Forms use React 19's `action={asyncHandler}` receiving `FormData` (`formData.get("name")`), not `onChange` + state.
- Route guards: `components/CheckLogin.jsx` wraps the authenticated routes as a layout route rendering `<Outlet />`, validating the cookie via `GET /api/auth/user` and redirecting to `/login`.
- `Create.jsx` stages sets in component state and POSTs the bare array (not a wrapper object) to `/api/workout`.

## Known bugs — verify before assuming a feature works

- **`POST /api/auth/register` always fails with HTTP 400 `{"message":"workout is not defined"}`.** `src/auth.js:28` calls `await workout.save()`, but `workout` is never imported in that file. Confirmed against a running server. This blocks the signup flow.
- `components/NavBar.jsx:12` uses `class="navbar"` instead of `className`, so that rule never applies.
- `src/workout.js:10-11` has leftover `console.log` debug output.

## Style

- **Double quotes**, 4-space indent, semicolons — in both backend and frontend (frontend overrides the Vite template's 2-space/single-quote default).
- Plain JS/JSX, no TypeScript. `key={index}` is used for list items throughout.
- Commit messages are informal and mix Finnish and English (e.g. `auth tehty frontendiin`, `fixed 400 error when POSTing exercise`). Match that style; don't add conventional-commit prefixes.
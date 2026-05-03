# React Redux Node Interview Reference

This is a runnable study project for senior/staff React, Redux, and Node.js interviews. It is intentionally small enough to read end-to-end, but broad enough to discuss common interview topics with concrete code.

## Run Locally

This project can run with only Node.js because the frontend imports React and Redux Toolkit from an ESM CDN in `client/public/index.html`.

```bash
cd interview-react-redux-node-reference
node server/index.js
```

Open:

```text
http://localhost:4173
```

Optional scripts for machines with npm:

```bash
npm run dev
npm test
```

## Demo Logins

Use these emails in the app:

- `ada@example.com` admin user
- `grace@example.com` engineer user
- `linus@example.com` engineer user

Admin-only behavior:

- `GET /api/users`
- `PATCH /api/products/:id`
- The "Admin -$5" button in the catalog

## What This Covers

React:

- Component composition
- Props and local state
- Controlled forms
- `useEffect` for side effects
- Custom hooks
- `useMemo` for derived values
- Conditional rendering
- List rendering and stable keys
- Loading, empty, and error states

Redux Toolkit:

- `configureStore`
- `createSlice`
- `createAsyncThunk`
- `extraReducers`
- `addMatcher`
- Selectors and memoized selectors
- Normalized entity state
- Reading auth token from `getState`
- Aborting stale async thunks

Node.js:

- Native HTTP server
- Custom router with route params
- Middleware-style request lifecycle
- JSON body parsing from streams
- CORS
- Centralized error handling
- Auth and role checks
- Service-layer boundaries
- Static SPA serving

## Suggested Interview Walkthrough

1. Start at `client/src/app/App.js` and explain the app layout, tabs, and high-level state flow.
2. Open `client/src/features/products/productsSlice.js` and explain async thunks, normalized state, selectors, and reducers.
3. Open `client/src/features/products/ProductCatalog.js` and explain debounced search, request cancellation, memoized derived data, and conditional UI.
4. Open `server/index.js` and explain the request lifecycle.
5. Open `server/routes/productRoutes.js` and `server/services/productService.js` and explain transport logic versus business logic.
6. Discuss production upgrades: real JWTs, schema validation, database repository, rate limiting, logging, tests, CI, caching, accessibility testing, and observability.

## API Examples

```bash
curl http://localhost:4173/api/products
```

```bash
curl -X POST http://localhost:4173/api/auth/login \
  -H "content-type: application/json" \
  -d '{"email":"ada@example.com"}'
```

Use the returned token:

```bash
curl http://localhost:4173/api/users \
  -H "authorization: Bearer YOUR_TOKEN"
```

## Folder Structure

```text
client/
  public/index.html          Import map and app mount
  src/app/                   Store and app shell
  src/components/            Reusable UI components
  src/features/              Redux feature folders
  src/hooks/                 Custom React hooks
  src/lib/                   API client and React helper
  src/pages/                 Study/reference pages
  src/styles/                CSS
server/
  config/                    Runtime configuration
  data/                      In-memory seed data
  middleware/                Cross-cutting request concerns
  routes/                    HTTP route handlers
  services/                  Business logic
  utils/                     Router and HTTP helpers
```

## Notes

The frontend uses CDN imports to avoid a build step. For a production app, you would normally use Vite, Next.js, Remix, or another framework and install dependencies locally.

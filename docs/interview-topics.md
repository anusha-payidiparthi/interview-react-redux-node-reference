# Interview Topic Map

Use this file as a quick index before interviews. Each topic points to code you can open and explain.

## React

| Topic | File | What to explain |
| --- | --- | --- |
| App composition | `client/src/app/App.js` | Shell layout, tabs, child feature ownership, state living close to use. |
| Forms | `client/src/features/auth/LoginPanel.js` | Controlled select, submit handler, disabled state, error rendering. |
| Effects | `client/src/features/products/ProductCatalog.js` | Fetching when filters change and aborting stale requests. |
| Custom hooks | `client/src/hooks/useDebouncedValue.js` | Debounce mechanics and cleanup functions. |
| Derived UI state | `client/src/features/products/ProductCatalog.js` | `useMemo` for average rating. |
| Reusable components | `client/src/components/StatusBanner.js` | Loading, error, and success UI consistency. |
| Conditional rendering | `client/src/features/cart/CartPanel.js` | Empty cart versus item list. |
| Accessibility basics | `client/src/app/App.js` | `aria-label` on navigation and semantic regions. |

## Redux Toolkit

| Topic | File | What to explain |
| --- | --- | --- |
| Store setup | `client/src/app/store.js` | Reducer map, built-in thunk middleware, DevTools defaults. |
| Slices | `client/src/features/auth/authSlice.js` | Initial state, reducers, generated actions. |
| Async thunks | `client/src/features/products/productsSlice.js` | Pending/fulfilled/rejected lifecycle and request cancellation. |
| Selectors | `client/src/features/cart/cartSlice.js` | Encapsulation and formatted derived values. |
| Normalized state | `client/src/features/products/productsSlice.js` | `entities` + `ids` for fast lookup and stable updates. |
| Cross-slice data | `client/src/features/cart/cartSlice.js` | Reading the auth token via `thunkApi.getState()`. |
| Error handling | `client/src/lib/apiClient.js` | Throwing typed API errors and reducing them into slice state. |

## Node.js

| Topic | File | What to explain |
| --- | --- | --- |
| HTTP server | `server/index.js` | Request routing, middleware order, API versus static serving. |
| Custom router | `server/utils/router.js` | Method/path matching and route params. |
| Body parsing | `server/utils/http.js` | Async iterable request stream and JSON parsing. |
| Middleware | `server/middleware/*.js` | CORS, logging, auth, and error handling. |
| Services | `server/services/*.js` | Business logic isolated from request/response objects. |
| Auth | `server/middleware/auth.js` | Authentication versus authorization. |
| Static serving | `server/static.js` | Serving assets and SPA fallback. |
| Tests | `server/services/productService.test.js` | Fast unit tests around business behavior. |

## Senior/Staff Discussion Prompts

- How would you migrate the in-memory data layer to Postgres or MongoDB?
- Where would you add schema validation, and why should it sit near route boundaries?
- How would you handle cache invalidation for product search?
- What should be tested at reducer, component, API, and end-to-end levels?
- How would you observe this service in production: logs, metrics, tracing, dashboards, alerts?
- How would you split this app into teams or ownership boundaries?
- What changes are needed for security: real password flow, JWT verification, refresh tokens, CSRF policy, rate limits?
- What are the tradeoffs between Redux Toolkit, React Query, Zustand, Context, and server components?

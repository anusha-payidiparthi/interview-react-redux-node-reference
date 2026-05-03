import { h } from '../lib/h.js';

const backendTopics = [
  ['HTTP server', 'server/index.js creates the server, applies middleware, routes API calls, and serves the SPA.'],
  ['Middleware', 'CORS, logging, auth, and error handling show request lifecycle concerns.'],
  ['Routing', 'server/utils/router.js demonstrates params and method matching without Express magic.'],
  ['Services', 'Product, cart, and user services isolate business logic from transport logic.'],
  ['Security', 'Token auth and role checks are simplified but show where authorization belongs.'],
  ['Scalability', 'The in-memory db is intentionally replaceable by a repository/database layer.']
];

export function ArchitectureMap() {
  return h(
    'main',
    { className: 'doc-page' },
    h('h2', null, 'Node.js API Architecture'),
    h('p', null, 'This app avoids server dependencies so every moving piece is visible for interview study.'),
    h(
      'div',
      { className: 'topic-grid' },
      backendTopics.map(([title, body]) => h('article', { key: title }, h('h3', null, title), h('p', null, body)))
    ),
    h(
      'pre',
      { className: 'code-sample' },
      `Request lifecycle:
browser -> fetch('/api/products')
server/index.js -> middleware -> router
route handler -> service -> data
service response -> sendJson -> Redux thunk -> reducer -> React render`
    )
  );
}

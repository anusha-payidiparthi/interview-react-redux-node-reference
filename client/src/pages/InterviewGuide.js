import { h } from '../lib/h.js';

const topics = [
  ['React fundamentals', 'Components, props, state, effects, controlled forms, conditional rendering, composition.'],
  ['React performance', 'useMemo for derived calculations, debounced input, normalized state, stable keys.'],
  ['Redux Toolkit', 'configureStore, createSlice, createAsyncThunk, extraReducers, selectors, action matching.'],
  ['Async UI', 'Loading, success, failure, aborting stale requests, optimistic update discussion points.'],
  ['Node.js', 'HTTP server, routing, streams/body parsing, middleware, error boundaries, auth context.'],
  ['System design', 'Client/server boundary, caching opportunities, pagination, role-based authorization, data modeling.'],
  ['Testing ideas', 'Reducer unit tests, thunk integration tests, component tests, API route tests, contract tests.']
];

export function InterviewGuide() {
  return h(
    'main',
    { className: 'doc-page' },
    h('h2', null, 'How To Use This Project For Interviews'),
    h(
      'ol',
      { className: 'study-list' },
      h('li', null, 'Run the app and explain the request flow from UI event to API response to Redux state update.'),
      h('li', null, 'Pick one feature folder and explain its slice, selectors, thunks, and components.'),
      h('li', null, 'Open the server folder and explain how middleware, routes, services, and data are separated.'),
      h('li', null, 'Discuss what you would change for production: database, JWTs, validation library, tests, logging, observability.')
    ),
    h(
      'div',
      { className: 'topic-grid' },
      topics.map(([title, body]) => h('article', { key: title }, h('h3', null, title), h('p', null, body)))
    )
  );
}

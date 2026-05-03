import { HttpError } from './http.js';

function compilePath(path) {
  const keys = [];
  const pattern = path
    .split('/')
    .map((part) => {
      if (!part.startsWith(':')) return part;
      keys.push(part.slice(1));
      return '([^/]+)';
    })
    .join('/');

  return { keys, regex: new RegExp(`^${pattern}$`) };
}

export function createRouter() {
  const routes = [];

  function add(method, path, handler) {
    routes.push({ method, path, handler, ...compilePath(path) });
  }

  async function handle(req, res, context) {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const route = routes.find((candidate) => {
      return candidate.method === req.method && candidate.regex.test(url.pathname);
    });

    if (!route) {
      throw new HttpError(404, `No route found for ${req.method} ${url.pathname}`);
    }

    const values = route.regex.exec(url.pathname).slice(1);
    const params = Object.fromEntries(route.keys.map((key, index) => [key, values[index]]));

    return route.handler(req, res, { ...context, params, url });
  }

  return {
    get: (path, handler) => add('GET', path, handler),
    post: (path, handler) => add('POST', path, handler),
    patch: (path, handler) => add('PATCH', path, handler),
    delete: (path, handler) => add('DELETE', path, handler),
    handle
  };
}

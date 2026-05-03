import fs from 'node:fs/promises';
import path from 'node:path';
import { env } from './config/env.js';

const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml'
};

export async function serveStatic(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const clientRoot = path.normalize(new URL('.', env.clientDir).pathname);
  const requestedPath = url.pathname === '/' ? '/public/index.html' : url.pathname;
  const filePath = path.normalize(path.join(clientRoot, requestedPath));

  // Prevent path traversal. Any requested asset must stay inside /client.
  if (!filePath.startsWith(clientRoot)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  try {
    const file = await fs.readFile(filePath);
    res.writeHead(200, {
      'content-type': contentTypes[path.extname(filePath)] || 'application/octet-stream'
    });
    res.end(file);
  } catch {
    // Single-page-app fallback lets browser refresh work for client routes.
    const html = await fs.readFile(path.join(clientRoot, 'public/index.html'));
    res.writeHead(200, { 'content-type': contentTypes['.html'] });
    res.end(html);
  }
}

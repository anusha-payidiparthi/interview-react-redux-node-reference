import http from 'node:http';
import { env } from './config/env.js';
import { applyCors } from './middleware/cors.js';
import { handleError } from './middleware/errorHandler.js';
import { logRequest } from './middleware/logger.js';
import { registerAuthRoutes } from './routes/authRoutes.js';
import { registerCartRoutes } from './routes/cartRoutes.js';
import { registerProductRoutes } from './routes/productRoutes.js';
import { registerUserRoutes } from './routes/userRoutes.js';
import { serveStatic } from './static.js';
import { createRouter } from './utils/router.js';
import { usersByToken } from './services/userService.js';

const router = createRouter();

registerAuthRoutes(router);
registerProductRoutes(router);
registerUserRoutes(router);
registerCartRoutes(router);

const server = http.createServer(async (req, res) => {
  logRequest(req, res);
  if (applyCors(req, res)) return;

  try {
    if (req.url.startsWith('/api/')) {
      await router.handle(req, res, { req, res, usersByToken });
      return;
    }

    await serveStatic(req, res);
  } catch (error) {
    handleError(error, res);
  }
});

server.listen(env.port, env.host, () => {
  console.log(`Interview reference app running at http://${env.host}:${env.port}`);
});

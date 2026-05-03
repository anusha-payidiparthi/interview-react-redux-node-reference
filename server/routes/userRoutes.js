import { requireRole, requireUser } from '../middleware/auth.js';
import { listUsers } from '../services/userService.js';
import { sendJson } from '../utils/http.js';

export function registerUserRoutes(router) {
  router.get('/api/me', async (req, res, context) => {
    sendJson(res, 200, requireUser(context));
  });

  router.get('/api/users', async (req, res, context) => {
    const user = requireUser(context);
    requireRole(user, 'admin');
    sendJson(res, 200, listUsers());
  });
}

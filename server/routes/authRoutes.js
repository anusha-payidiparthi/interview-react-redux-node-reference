import { login } from '../services/userService.js';
import { readJson, sendJson } from '../utils/http.js';

export function registerAuthRoutes(router) {
  router.post('/api/auth/login', async (req, res) => {
    const body = await readJson(req);
    const session = login(body);
    sendJson(res, 200, session);
  });
}

import { requireRole, requireUser } from '../middleware/auth.js';
import { getProduct, listProducts, updateProduct } from '../services/productService.js';
import { parseQuery, readJson, sendJson } from '../utils/http.js';

export function registerProductRoutes(router) {
  router.get('/api/products', async (req, res) => {
    sendJson(res, 200, listProducts(parseQuery(req)));
  });

  router.get('/api/products/:id', async (req, res, context) => {
    sendJson(res, 200, getProduct(context.params.id));
  });

  router.patch('/api/products/:id', async (req, res, context) => {
    const user = requireUser(context);
    requireRole(user, 'admin');
    const body = await readJson(req);
    sendJson(res, 200, updateProduct(context.params.id, body));
  });
}

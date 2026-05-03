import { requireUser } from '../middleware/auth.js';
import { addToCart, getCart, removeFromCart } from '../services/cartService.js';
import { readJson, sendJson } from '../utils/http.js';

export function registerCartRoutes(router) {
  router.get('/api/cart', async (req, res, context) => {
    const user = requireUser(context);
    sendJson(res, 200, getCart(user.id));
  });

  router.post('/api/cart/items', async (req, res, context) => {
    const user = requireUser(context);
    const body = await readJson(req);
    sendJson(res, 201, addToCart(user.id, body));
  });

  router.delete('/api/cart/items/:productId', async (req, res, context) => {
    const user = requireUser(context);
    sendJson(res, 200, removeFromCart(user.id, context.params.productId));
  });
}

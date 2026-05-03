import { db } from '../data/seed.js';
import { getProduct } from './productService.js';

function getCartItems(userId) {
  if (!db.carts.has(userId)) db.carts.set(userId, []);
  return db.carts.get(userId);
}

export function getCart(userId) {
  const items = getCartItems(userId).map((item) => {
    const product = getProduct(item.productId);
    return {
      ...item,
      product,
      lineTotal: product.price * item.quantity
    };
  });

  return {
    items,
    summary: {
      totalItems: items.reduce((sum, item) => sum + item.quantity, 0),
      subtotal: items.reduce((sum, item) => sum + item.lineTotal, 0)
    }
  };
}

export function addToCart(userId, { productId, quantity = 1 }) {
  getProduct(productId);
  const cart = getCartItems(userId);
  const existing = cart.find((item) => item.productId === productId);

  if (existing) existing.quantity += quantity;
  else cart.push({ productId, quantity });

  return getCart(userId);
}

export function removeFromCart(userId, productId) {
  const cart = getCartItems(userId);
  const nextCart = cart.filter((item) => item.productId !== productId);
  db.carts.set(userId, nextCart);
  return getCart(userId);
}

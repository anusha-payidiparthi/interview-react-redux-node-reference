import { db } from '../data/seed.js';
import { HttpError, pick } from '../utils/http.js';

export function listProducts({ search = '', category = 'all', sort = 'rating', page = '1', limit = '10' }) {
  const normalizedSearch = search.trim().toLowerCase();
  const pageNumber = Math.max(Number(page) || 1, 1);
  const pageSize = Math.min(Math.max(Number(limit) || 10, 1), 50);

  let items = db.products.filter((product) => {
    const matchesCategory = category === 'all' || product.category === category;
    const matchesSearch =
      normalizedSearch.length === 0 ||
      product.name.toLowerCase().includes(normalizedSearch) ||
      product.tags.some((tag) => tag.includes(normalizedSearch));

    return matchesCategory && matchesSearch;
  });

  const sorters = {
    rating: (a, b) => b.rating - a.rating,
    priceAsc: (a, b) => a.price - b.price,
    priceDesc: (a, b) => b.price - a.price,
    name: (a, b) => a.name.localeCompare(b.name)
  };

  items = items.toSorted(sorters[sort] || sorters.rating);
  const start = (pageNumber - 1) * pageSize;

  return {
    items: items.slice(start, start + pageSize),
    meta: {
      page: pageNumber,
      limit: pageSize,
      total: items.length,
      totalPages: Math.ceil(items.length / pageSize)
    }
  };
}

export function getProduct(id) {
  const product = db.products.find((item) => item.id === id);
  if (!product) throw new HttpError(404, 'Product not found.');
  return product;
}

export function updateProduct(id, patch) {
  const product = getProduct(id);
  const safePatch = pick(patch, ['name', 'category', 'price', 'rating', 'inventory', 'tags']);

  Object.assign(product, safePatch);
  return product;
}

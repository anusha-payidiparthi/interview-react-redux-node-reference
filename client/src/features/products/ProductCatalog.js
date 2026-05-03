import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { EmptyState } from '../../components/EmptyState.js';
import { StatusBanner } from '../../components/StatusBanner.js';
import { useDebouncedValue } from '../../hooks/useDebouncedValue.js';
import { h } from '../../lib/h.js';
import { addProductToCart } from '../cart/cartSlice.js';
import { selectAuthToken, selectIsAdmin } from '../auth/authSlice.js';
import {
  fetchProducts,
  filtersChanged,
  productSelected,
  selectCategories,
  selectProductFilters,
  selectProducts,
  selectSelectedProduct,
  updateProduct
} from './productsSlice.js';

export function ProductCatalog() {
  const dispatch = useDispatch();
  const products = useSelector(selectProducts);
  const selectedProduct = useSelector(selectSelectedProduct);
  const categories = useSelector(selectCategories);
  const filters = useSelector(selectProductFilters);
  const status = useSelector((state) => state.products.status);
  const error = useSelector((state) => state.products.error);
  const isAdmin = useSelector(selectIsAdmin);
  const token = useSelector(selectAuthToken);
  const [searchInput, setSearchInput] = useState(filters.search);
  const debouncedSearch = useDebouncedValue(searchInput, 350);

  useEffect(() => {
    dispatch(filtersChanged({ search: debouncedSearch }));
  }, [debouncedSearch, dispatch]);

  useEffect(() => {
    const promise = dispatch(fetchProducts(filters));
    return () => promise.abort();
  }, [dispatch, filters]);

  const averageRating = useMemo(() => {
    if (products.length === 0) return 'n/a';
    const sum = products.reduce((total, product) => total + product.rating, 0);
    return (sum / products.length).toFixed(2);
  }, [products]);

  return h(
    'section',
    { className: 'panel' },
    h(
      'div',
      { className: 'panel-header' },
      h('div', null, h('h2', null, 'Product Catalog'), h('p', { className: 'note' }, `Average rating in view: ${averageRating}`))
    ),
    h(
      'div',
      { className: 'toolbar' },
      h('input', {
        value: searchInput,
        placeholder: 'Search products or tags',
        onChange: (event) => setSearchInput(event.target.value)
      }),
      h(
        'select',
        {
          value: filters.category,
          onChange: (event) => dispatch(filtersChanged({ category: event.target.value }))
        },
        categories.map((category) => h('option', { key: category, value: category }, category))
      ),
      h(
        'select',
        {
          value: filters.sort,
          onChange: (event) => dispatch(filtersChanged({ sort: event.target.value }))
        },
        h('option', { value: 'rating' }, 'Top rated'),
        h('option', { value: 'priceAsc' }, 'Price low to high'),
        h('option', { value: 'priceDesc' }, 'Price high to low'),
        h('option', { value: 'name' }, 'Name')
      )
    ),
    h(StatusBanner, { status, error }),
    products.length === 0 && status !== 'loading'
      ? h(EmptyState, { title: 'No products found', message: 'Try a different search or category.' })
      : h(
          'div',
          { className: 'product-grid' },
          products.map((product) =>
            h(ProductCard, {
              key: product.id,
              product,
              isSelected: selectedProduct?.id === product.id,
              canEdit: isAdmin,
              canAddToCart: Boolean(token),
              onSelect: () => dispatch(productSelected(product.id)),
              onAddToCart: () => dispatch(addProductToCart(product.id)),
              onDiscount: () => dispatch(updateProduct({ id: product.id, patch: { price: Math.max(product.price - 5, 1) } }))
            })
          )
        ),
    selectedProduct &&
      h(
        'pre',
        { className: 'code-sample' },
        JSON.stringify(
          {
            normalizedReduxState: 'products.entities[id]',
            selectedProduct
          },
          null,
          2
        )
      )
  );
}

function ProductCard({ product, isSelected, canEdit, canAddToCart, onSelect, onAddToCart, onDiscount }) {
  return h(
    'article',
    { className: isSelected ? 'product-card selected' : 'product-card' },
    h('div', { className: 'card-topline' }, h('span', null, product.category), h('strong', null, `$${product.price}`)),
    h('h3', null, product.name),
    h('p', null, `Rating ${product.rating} | Inventory ${product.inventory}`),
    h('div', { className: 'tag-row' }, product.tags.map((tag) => h('span', { key: tag }, tag))),
    h(
      'div',
      { className: 'button-row' },
      h('button', { onClick: onSelect }, 'Inspect'),
      h('button', { disabled: !canAddToCart, onClick: onAddToCart }, canAddToCart ? 'Add' : 'Login to add'),
      canEdit && h('button', { onClick: onDiscount }, 'Admin -$5')
    )
  );
}

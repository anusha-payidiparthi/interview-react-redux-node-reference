import { useDispatch, useSelector } from 'react-redux';
import { h } from '../../lib/h.js';
import { removeProductFromCart, selectCartItems, selectFormattedSubtotal } from './cartSlice.js';

export function CartPanel() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const subtotal = useSelector(selectFormattedSubtotal);

  return h(
    'section',
    { className: 'panel' },
    h('div', { className: 'panel-header' }, h('h2', null, 'Cart Slice'), h('strong', null, subtotal)),
    items.length === 0
      ? h('p', { className: 'note' }, 'Login, add products, and watch async cart thunks update derived selectors.')
      : h(
          'ul',
          { className: 'cart-list' },
          items.map((item) =>
            h(
              'li',
              { key: item.productId },
              h('span', null, `${item.product.name} x ${item.quantity}`),
              h('button', { onClick: () => dispatch(removeProductFromCart(item.productId)) }, 'Remove')
            )
          )
        )
  );
}

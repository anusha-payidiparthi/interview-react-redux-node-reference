import { h } from '../lib/h.js';

export function EmptyState({ title, message }) {
  return h('div', { className: 'empty-state' }, h('strong', null, title), h('p', null, message));
}

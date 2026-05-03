import { h } from '../lib/h.js';

export function StatusBanner({ status, error, children }) {
  if (status === 'loading') return h('div', { className: 'status loading' }, 'Loading...');
  if (status === 'failed') return h('div', { className: 'status error' }, error || 'Something went wrong.');
  if (!children) return null;
  return h('div', { className: 'status success' }, children);
}

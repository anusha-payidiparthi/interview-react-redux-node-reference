import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { h } from '../lib/h.js';
import { LoginPanel } from '../features/auth/LoginPanel.js';
import { ProductCatalog } from '../features/products/ProductCatalog.js';
import { CartPanel } from '../features/cart/CartPanel.js';
import { AdminPanel } from '../features/users/AdminPanel.js';
import { InterviewGuide } from '../pages/InterviewGuide.js';
import { ArchitectureMap } from '../pages/ArchitectureMap.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { fetchCart } from '../features/cart/cartSlice.js';
import { selectCurrentUser } from '../features/auth/authSlice.js';

const tabs = [
  { id: 'catalog', label: 'React + Redux' },
  { id: 'node', label: 'Node API' },
  { id: 'guide', label: 'Interview Guide' }
];

export function App() {
  const [activeTab, setActiveTab] = useState('catalog');
  const dispatch = useDispatch();
  const user = useSelector(selectCurrentUser);

  useDocumentTitle(`Interview Reference | ${activeTab}`);

  useEffect(() => {
    dispatch(fetchCart());
  }, [dispatch, user?.id]);

  const greeting = useMemo(() => {
    return user ? `Signed in as ${user.name} (${user.role})` : 'Sign in to test protected flows';
  }, [user]);

  return h(
    'div',
    { className: 'app-shell' },
    h(
      'header',
      { className: 'topbar' },
      h('div', null, h('p', { className: 'eyebrow' }, 'Senior Frontend Interview Prep'), h('h1', null, 'React Redux Node Reference')),
      h('div', { className: 'session-pill' }, greeting)
    ),
    h(
      'nav',
      { className: 'tabs', 'aria-label': 'Main sections' },
      tabs.map((tab) =>
        h(
          'button',
          {
            key: tab.id,
            className: activeTab === tab.id ? 'tab active' : 'tab',
            onClick: () => setActiveTab(tab.id)
          },
          tab.label
        )
      )
    ),
    activeTab === 'catalog' &&
      h(
        'main',
        { className: 'workspace-grid' },
        h('section', { className: 'main-pane' }, h(LoginPanel), h(ProductCatalog)),
        h('aside', { className: 'side-pane' }, h(CartPanel), h(AdminPanel))
      ),
    activeTab === 'node' && h(ArchitectureMap),
    activeTab === 'guide' && h(InterviewGuide)
  );
}

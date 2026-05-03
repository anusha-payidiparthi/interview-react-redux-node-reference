import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { h } from '../../lib/h.js';
import { selectIsAdmin } from '../auth/authSlice.js';
import { fetchUsers, selectUsers } from './usersSlice.js';

export function AdminPanel() {
  const dispatch = useDispatch();
  const isAdmin = useSelector(selectIsAdmin);
  const users = useSelector(selectUsers);
  const status = useSelector((state) => state.users.status);
  const error = useSelector((state) => state.users.error);

  useEffect(() => {
    if (isAdmin) dispatch(fetchUsers());
  }, [dispatch, isAdmin]);

  return h(
    'section',
    { className: 'panel' },
    h('div', { className: 'panel-header' }, h('h2', null, 'Admin Data')),
    !isAdmin && h('p', { className: 'note' }, 'Login as ada@example.com to load protected admin-only users.'),
    status === 'failed' && h('p', { className: 'error-text' }, error),
    isAdmin &&
      h(
        'ul',
        { className: 'user-list' },
        users.map((user) => h('li', { key: user.id }, h('strong', null, user.name), h('span', null, user.role)))
      )
  );
}

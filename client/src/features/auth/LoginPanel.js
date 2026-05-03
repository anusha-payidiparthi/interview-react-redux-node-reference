import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { h } from '../../lib/h.js';
import { login, logout, selectCurrentUser } from './authSlice.js';

const demoUsers = ['ada@example.com', 'grace@example.com', 'linus@example.com'];

export function LoginPanel() {
  const dispatch = useDispatch();
  const user = useSelector(selectCurrentUser);
  const status = useSelector((state) => state.auth.status);
  const error = useSelector((state) => state.auth.error);
  const [email, setEmail] = useState(demoUsers[0]);

  function handleSubmit(event) {
    event.preventDefault();
    dispatch(login(email));
  }

  return h(
    'section',
    { className: 'panel' },
    h('div', { className: 'panel-header' }, h('h2', null, 'Auth Flow'), user && h('button', { onClick: () => dispatch(logout()) }, 'Logout')),
    h(
      'form',
      { className: 'inline-form', onSubmit: handleSubmit },
      h(
        'label',
        null,
        'Demo user',
        h(
          'select',
          { value: email, onChange: (event) => setEmail(event.target.value) },
          demoUsers.map((demoEmail) => h('option', { key: demoEmail, value: demoEmail }, demoEmail))
        )
      ),
      h('button', { disabled: status === 'loading' }, status === 'loading' ? 'Signing in...' : 'Login')
    ),
    error && h('p', { className: 'error-text' }, error),
    h(
      'p',
      { className: 'note' },
      'Topics: controlled forms, async thunks, localStorage persistence, protected API calls, role-based UI.'
    )
  );
}

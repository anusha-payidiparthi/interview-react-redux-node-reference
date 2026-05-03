import { HttpError } from '../utils/http.js';

// This intentionally keeps auth simple for interview study. The important idea
// is the API boundary: decode credentials once, attach user context, and let
// downstream route handlers ask authorization questions.
export function requireUser(context) {
  const authHeader = context.req.headers.authorization || '';
  const [, token] = authHeader.split(' ');

  if (!token) {
    throw new HttpError(401, 'Missing Bearer token. Use POST /api/auth/login first.');
  }

  const user = context.usersByToken.get(token);

  if (!user) {
    throw new HttpError(401, 'Invalid or expired token.');
  }

  return user;
}

export function requireRole(user, role) {
  if (user.role !== role) {
    throw new HttpError(403, `Requires ${role} role.`);
  }
}

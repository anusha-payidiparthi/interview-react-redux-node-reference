import crypto from 'node:crypto';
import { db } from '../data/seed.js';
import { HttpError } from '../utils/http.js';

export const usersByToken = new Map();

export function login({ email }) {
  const user = db.users.find((candidate) => candidate.email === email);
  if (!user) throw new HttpError(401, 'Unknown user email.');

  const token = crypto.randomBytes(24).toString('hex');
  usersByToken.set(token, user);

  return { token, user };
}

export function listUsers() {
  return db.users;
}

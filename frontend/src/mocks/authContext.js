import { getDb } from './db/store.js';

export function getBearerToken(request) {
  const auth = request.headers.get('authorization');
  if (!auth || !auth.toLowerCase().startsWith('bearer ')) return null;
  return auth.slice(7).trim();
}

export function getUserIdForToken(token) {
  if (!token) return null;
  const db = getDb();
  if (db.tokenToUserId.has(token)) return db.tokenToUserId.get(token);
  return null;
}

export function requireAuthUserId(request) {
  const token = getBearerToken(request);
  return getUserIdForToken(token);
}

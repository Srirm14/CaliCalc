import { http, HttpResponse } from 'msw';
import { delayGet, delayMut } from '../delays.js';
import { getDb } from '../db/store.js';
import { requireAuthUserId } from '../authContext.js';

export const authHandlers = [
  http.post('*/auth/register', async ({ request }) => {
    await delayMut();
    const body = await request.json();
    const db = getDb();
    const id = db.counters.pending++;
    db.pendingRegistrations.push({
      id,
      email: body.email,
      full_name: body.full_name,
      created_at: new Date().toISOString(),
    });
    return HttpResponse.json({ message: 'Registration queued for approval', id });
  }),

  http.post('*/auth/login', async ({ request }) => {
    await delayMut();
    const body = await request.json();
    const db = getDb();
    const user = db.users.find((u) => u.name === body.name);
    if (!user || user.password !== body.password) {
      return HttpResponse.json({ detail: 'Invalid credentials' }, { status: 401 });
    }
    const token = `mock.jwt.${user.id}.${encodeURIComponent(user.name)}`;
    db.tokenToUserId.set(token, user.id);
    return HttpResponse.json({ access_token: token, token_type: 'bearer' });
  }),

  http.get('*/auth/me', async ({ request }) => {
    await delayGet();
    const userId = requireAuthUserId(request);
    if (userId == null) {
      return HttpResponse.json({ detail: 'Invalid token' }, { status: 401 });
    }
    const db = getDb();
    const user = db.users.find((u) => u.id === userId);
    if (!user) {
      return HttpResponse.json({ detail: 'User not found' }, { status: 401 });
    }
    return HttpResponse.json({
      id: user.id,
      name: user.name,
      password_hash: user.password_hash,
    });
  }),

  http.get('*/auth/pending-registrations', async ({ request }) => {
    await delayGet();
    if (requireAuthUserId(request) == null) {
      return HttpResponse.json({ detail: 'Invalid token' }, { status: 401 });
    }
    return HttpResponse.json(getDb().pendingRegistrations);
  }),

  http.post('*/auth/approve/:queueId', async ({ request, params }) => {
    await delayMut();
    if (requireAuthUserId(request) == null) {
      return HttpResponse.json({ detail: 'Invalid token' }, { status: 401 });
    }
    const queueId = Number(params.queueId);
    const db = getDb();
    const idx = db.pendingRegistrations.findIndex((p) => p.id === queueId);
    if (idx === -1) {
      return HttpResponse.json({ detail: 'Pending registration not found' }, { status: 404 });
    }
    const [pending] = db.pendingRegistrations.splice(idx, 1);
    const newId = db.counters.user++;
    db.users.push({
      id: newId,
      name: pending.email.split('@')[0],
      password: 'changeme',
      password_hash: '$2b$12$mockapproved',
    });
    return HttpResponse.json({ message: 'User approved', user_id: newId });
  }),
];

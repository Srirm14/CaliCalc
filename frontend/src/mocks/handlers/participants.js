import { http, HttpResponse } from 'msw';
import { delayGet, delayMut } from '../delays.js';
import { getDb, selectParticipantsJoined, activityCountForParticipant } from '../db/store.js';
import { requireAuthUserId } from '../authContext.js';

export const participantsHandlers = [
  http.post('*/participants/create', async ({ request }) => {
    await delayMut();
    if (requireAuthUserId(request) == null) {
      return HttpResponse.json({ detail: 'Invalid token' }, { status: 401 });
    }
    const body = await request.json();
    if (!body.event_id || body.event_id.length === 0) {
      return HttpResponse.json({ detail: 'At least one event must be selected' }, { status: 400 });
    }
    const db = getDb();
    const id = db.counters.participant++;
    db.participants.push({
      id,
      name: body.name,
      age: body.age,
      gender: body.gender,
      weight: body.weight,
      phone: body.phone,
      country: body.country,
      state: body.state,
    });
    for (const eventId of body.event_id) {
      db.participantsEvents.push({ participant_id: id, event_id: eventId });
    }
    return HttpResponse.json({ message: 'Participant created successfully', participant_id: id });
  }),

  http.get('*/participants/get', async ({ request }) => {
    await delayGet();
    if (requireAuthUserId(request) == null) {
      return HttpResponse.json({ detail: 'Invalid token' }, { status: 401 });
    }
    return HttpResponse.json(selectParticipantsJoined());
  }),

  http.get('*/participants/get/:id', async ({ request, params }) => {
    await delayGet();
    if (requireAuthUserId(request) == null) {
      return HttpResponse.json({ detail: 'Invalid token' }, { status: 401 });
    }
    const id = Number(params.id);
    const db = getDb();
    const p = db.participants.find((x) => x.id === id);
    if (!p) return HttpResponse.json([]);
    return HttpResponse.json([{ ...p }]);
  }),

  http.get('*/participants/by_event/:id', async ({ request, params }) => {
    await delayGet();
    if (requireAuthUserId(request) == null) {
      return HttpResponse.json({ detail: 'Invalid token' }, { status: 401 });
    }
    const eventId = Number(params.id);
    const db = getDb();
    const rows = [];
    for (const pe of db.participantsEvents) {
      if (pe.event_id !== eventId) continue;
      const p = db.participants.find((x) => x.id === pe.participant_id);
      if (!p) continue;
      rows.push({
        ...p,
        event_id: pe.event_id,
        participant_id: pe.participant_id,
      });
    }
    return HttpResponse.json(rows);
  }),

  http.put('*/participants/update/:id', async ({ request, params }) => {
    await delayMut();
    if (requireAuthUserId(request) == null) {
      return HttpResponse.json({ detail: 'Invalid token' }, { status: 401 });
    }
    const id = Number(params.id);
    const body = await request.json();
    if (body.event_id !== undefined && body.event_id.length === 0) {
      return HttpResponse.json({ detail: 'At least one event must be selected' }, { status: 400 });
    }
    const db = getDb();
    const p = db.participants.find((x) => x.id === id);
    if (!p) {
      return HttpResponse.json({ detail: 'Participant not found' }, { status: 404 });
    }
    Object.assign(p, {
      name: body.name,
      age: body.age,
      gender: body.gender,
      weight: body.weight,
      phone: body.phone,
      country: body.country,
      state: body.state,
    });
    if (body.event_id !== undefined) {
      db.participantsEvents = db.participantsEvents.filter((pe) => pe.participant_id !== id);
      for (const eventId of body.event_id) {
        db.participantsEvents.push({ participant_id: id, event_id: eventId });
      }
    }
    return HttpResponse.json({ message: 'Participant updated successfully' });
  }),

  http.delete('*/participants/delete/:id', async ({ request, params }) => {
    await delayMut();
    if (requireAuthUserId(request) == null) {
      return HttpResponse.json({ detail: 'Invalid token' }, { status: 401 });
    }
    const id = Number(params.id);
    const db = getDb();
    if (activityCountForParticipant(id) > 0) {
      return HttpResponse.json(
        { detail: 'Cannot delete participant with recorded activity. Please remove activity records first.' },
        { status: 400 }
      );
    }
    const p = db.participants.find((x) => x.id === id);
    if (!p) {
      return HttpResponse.json({ detail: 'Participant not found' }, { status: 404 });
    }
    db.participantsEvents = db.participantsEvents.filter((pe) => pe.participant_id !== id);
    db.participants = db.participants.filter((x) => x.id !== id);
    return HttpResponse.json({ message: 'Participant deleted successfully' });
  }),
];

import { http, HttpResponse } from 'msw';
import { delayGet, delayMut } from '../delays.js';
import {
  getDb,
  getEventTypeName,
  selectEventsJoined,
  participantCountForEvent,
} from '../db/store.js';
import { requireAuthUserId } from '../authContext.js';

export const eventsHandlers = [
  http.post('*/events/create', async ({ request }) => {
    await delayMut();
    if (requireAuthUserId(request) == null) {
      return HttpResponse.json({ detail: 'Invalid token' }, { status: 401 });
    }
    const body = await request.json();
    const db = getDb();
    const id = db.counters.event++;
    const description = body.description || body.name;
    db.events.push({
      id,
      name: body.name,
      description,
      event_type: body.event_type,
    });
    return HttpResponse.json({ message: 'Event created successfully' });
  }),

  http.get('*/events/get', async ({ request }) => {
    await delayGet();
    if (requireAuthUserId(request) == null) {
      return HttpResponse.json({ detail: 'Invalid token' }, { status: 401 });
    }
    return HttpResponse.json(selectEventsJoined());
  }),

  http.get('*/events/get/:id', async ({ request, params }) => {
    await delayGet();
    if (requireAuthUserId(request) == null) {
      return HttpResponse.json({ detail: 'Invalid token' }, { status: 401 });
    }
    const id = Number(params.id);
    const db = getDb();
    const ev = db.events.find((e) => e.id === id);
    if (!ev) return HttpResponse.json([]);
    return HttpResponse.json([
      {
        id: ev.id,
        name: ev.name,
        description: ev.description,
        event_type: getEventTypeName(ev.event_type),
      },
    ]);
  }),

  http.get('*/events/list_event_type', async ({ request }) => {
    await delayGet();
    if (requireAuthUserId(request) == null) {
      return HttpResponse.json({ detail: 'Invalid token' }, { status: 401 });
    }
    return HttpResponse.json(getDb().eventTypes);
  }),

  http.get('*/events/by_participant/:id', async ({ request, params }) => {
    await delayGet();
    if (requireAuthUserId(request) == null) {
      return HttpResponse.json({ detail: 'Invalid token' }, { status: 401 });
    }
    const participantId = Number(params.id);
    const db = getDb();
    const rows = [];
    for (const pe of db.participantsEvents) {
      if (pe.participant_id !== participantId) continue;
      const ev = db.events.find((e) => e.id === pe.event_id);
      if (!ev) continue;
      rows.push({
        id: ev.id,
        name: ev.name,
        description: ev.description,
        event_type: getEventTypeName(ev.event_type),
        event_id: pe.event_id,
        participant_id: pe.participant_id,
      });
    }
    return HttpResponse.json(rows);
  }),

  http.put('*/events/update/:id', async ({ request, params }) => {
    await delayMut();
    if (requireAuthUserId(request) == null) {
      return HttpResponse.json({ detail: 'Invalid token' }, { status: 401 });
    }
    const id = Number(params.id);
    const body = await request.json();
    const db = getDb();
    const ev = db.events.find((e) => e.id === id);
    if (!ev) return HttpResponse.json(0);
    ev.name = body.name;
    ev.description = body.description ?? body.name;
    ev.event_type = body.event_type;
    return HttpResponse.json(1);
  }),

  http.delete('*/events/delete/:id', async ({ request, params }) => {
    await delayMut();
    if (requireAuthUserId(request) == null) {
      return HttpResponse.json({ detail: 'Invalid token' }, { status: 401 });
    }
    const id = Number(params.id);
    const count = participantCountForEvent(id);
    if (count > 0) {
      return HttpResponse.json(
        {
          detail: `Cannot delete event: ${count} participant(s) are associated with this event. Please remove all participants before deleting.`,
        },
        { status: 400 }
      );
    }
    const db = getDb();
    const existed = db.events.some((e) => e.id === id);
    if (!existed) return HttpResponse.json(0);
    db.events = db.events.filter((e) => e.id !== id);
    db.participantsEvents = db.participantsEvents.filter((pe) => pe.event_id !== id);
    return HttpResponse.json(1);
  }),
];

import { http, HttpResponse } from 'msw';
import { delayGet, delayMut } from '../delays.js';
import { getDb } from '../db/store.js';
import { requireAuthUserId } from '../authContext.js';

const ACTIVITY_FIELDS_BY_EVENT = {
  1: ['attempt_id', 'time', 'is_success'],
  2: ['attempt_id', 'weight', 'type_of_activity', 'is_success'],
  3: ['attempt_id', 'time', 'type_of_activity', 'is_success'],
  4: ['attempt_id', 'time', 'type_of_activity', 'is_success'],
};

const MAX_ATTEMPTS_PER_EVENT = {
  1: 1,
  2: 6,
  3: 1,
  4: 1,
};

function projectRow(row, eventType) {
  const fields = ACTIVITY_FIELDS_BY_EVENT[eventType];
  if (!fields) return {};
  const out = {};
  for (const f of fields) {
    if (Object.prototype.hasOwnProperty.call(row, f) && row[f] !== undefined) {
      out[f] = row[f];
    }
  }
  return out;
}

export const activityHandlers = [
  http.post('*/activity/get_metrics/event_id/:eventId', async ({ request, params }) => {
    await delayGet();
    if (requireAuthUserId(request) == null) {
      return HttpResponse.json({ detail: 'Invalid token' }, { status: 401 });
    }
    const eventId = Number(params.eventId);
    const url = new URL(request.url);
    const participantId = Number(url.searchParams.get('participant_id'));
    const eventType = Number(url.searchParams.get('event_type'));
    if (!ACTIVITY_FIELDS_BY_EVENT[eventType]) {
      return HttpResponse.json({ detail: 'Invalid event type' }, { status: 400 });
    }
    const db = getDb();
    const rows = db.activities
      .filter((a) => a.event_id === eventId && a.participant_id === participantId && !a.is_deleted)
      .map((a) => projectRow(a, eventType));
    return HttpResponse.json(rows);
  }),

  http.post('*/activity/add_activity/', async ({ request }) => {
    await delayMut();
    if (requireAuthUserId(request) == null) {
      return HttpResponse.json({ detail: 'Invalid token' }, { status: 401 });
    }
    const body = await request.json();
    const et = body.event_type;
    if (!ACTIVITY_FIELDS_BY_EVENT[et]) {
      return HttpResponse.json({ detail: 'Invalid event type' }, { status: 400 });
    }
    const db = getDb();
    db.activities.push({
      event_id: body.event_id,
      participant_id: body.participant_id,
      attempt_id: body.attempt_id,
      weight: body.weight ?? null,
      type_of_activity: body.type_of_activity ?? '',
      reps: body.reps ?? null,
      time: body.time ?? null,
      is_success: body.is_success ?? null,
      is_deleted: body.is_deleted ?? false,
    });
    return HttpResponse.json({ message: 'Activity added successfully' });
  }),

  http.put('*/activity/update_activity/', async ({ request }) => {
    await delayMut();
    if (requireAuthUserId(request) == null) {
      return HttpResponse.json({ detail: 'Invalid token' }, { status: 401 });
    }
    const body = await request.json();
    const et = body.event_type;
    if (!ACTIVITY_FIELDS_BY_EVENT[et]) {
      return HttpResponse.json({ detail: 'Invalid event id' }, { status: 400 });
    }
    const max = MAX_ATTEMPTS_PER_EVENT[et];
    if (!(body.attempt_id >= 1 && body.attempt_id <= max)) {
      return HttpResponse.json({ detail: 'Invalid attempt id' }, { status: 400 });
    }
    const db = getDb();
    const row = db.activities.find(
      (a) =>
        a.event_id === body.event_id &&
        a.participant_id === body.participant_id &&
        a.attempt_id === body.attempt_id
    );
    if (!row) {
      return HttpResponse.json({ detail: 'Activity not found' }, { status: 404 });
    }
    row.time = body.time ?? null;
    row.weight = body.weight ?? null;
    row.type_of_activity = body.type_of_activity ?? '';
    row.is_success = body.is_success ?? null;
    return HttpResponse.json({ message: 'Activity updated successfully' });
  }),
];

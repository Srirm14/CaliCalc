import { createSeedData } from './seed.js';

let db = cloneDb(createSeedData());

function cloneDb(seed) {
  return {
    eventTypes: seed.eventTypes.map((r) => ({ ...r })),
    events: seed.events.map((r) => ({ ...r })),
    participants: seed.participants.map((r) => ({ ...r })),
    participantsEvents: seed.participantsEvents.map((r) => ({ ...r })),
    activities: seed.activities.map((r) => ({ ...r })),
    users: seed.users.map((r) => ({ ...r })),
    pendingRegistrations: seed.pendingRegistrations.map((r) => ({ ...r })),
    tokenToUserId: new Map(seed.tokenToUserId),
    counters: { ...seed.counters },
  };
}

export function resetDb() {
  db = cloneDb(createSeedData());
}

export function getDb() {
  return db;
}

export function getEventTypeName(eventTypeId) {
  const row = db.eventTypes.find((e) => e.id === eventTypeId);
  return row ? row.name : '';
}

/** Matches backend GET /events/get */
export function selectEventsJoined() {
  return db.events.map((ev) => ({
    id: ev.id,
    name: ev.name,
    description: ev.description,
    event_type: getEventTypeName(ev.event_type),
  }));
}

/** Matches backend GET /participants/get */
export function selectParticipantsJoined() {
  const rows = [];
  for (const pe of db.participantsEvents) {
    const p = db.participants.find((x) => x.id === pe.participant_id);
    const e = db.events.find((x) => x.id === pe.event_id);
    if (!p || !e) continue;
    rows.push({
      id: p.id,
      name: p.name,
      age: p.age,
      gender: p.gender,
      weight: p.weight,
      phone: p.phone,
      country: p.country,
      state: p.state,
      event_name: e.name,
      event_type: getEventTypeName(e.event_type),
    });
  }
  return rows;
}

export function participantCountForEvent(eventId) {
  return db.participantsEvents.filter((pe) => pe.event_id === eventId).length;
}

export function activityCountForParticipant(participantId) {
  return db.activities.filter((a) => a.participant_id === participantId).length;
}

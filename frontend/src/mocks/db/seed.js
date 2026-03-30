/**
 * Initial mock data — realistic street lifting / calisthenics tournament data.
 * IDs are stable so relationships stay consistent across sessions until mutated.
 */

export const EVENT_TYPE_NAMES = {
  1: 'Static Hold',
  2: 'Max Weight',
  3: 'Timed Skill',
  4: 'Endurance Skill',
};

export function createSeedData() {
  const eventTypes = [
    { id: 1, name: 'Static Hold' },
    { id: 2, name: 'Max Weight' },
    { id: 3, name: 'Timed Skill' },
    { id: 4, name: 'Endurance Skill' },
  ];

  const events = [
    { id: 1, name: 'Pacific Northwest Street Lifting Open', description: 'Annual qualifier for nationals. Strict judging on lockout and ROM.', event_type: 2 },
    { id: 2, name: 'Bay Area Calisthenics Cup', description: 'Open division with weighted and bodyweight events.', event_type: 1 },
    { id: 3, name: 'SoCal Muscle-Up Masters', description: 'Timed muscle-up and transition skills.', event_type: 3 },
    { id: 4, name: 'Denver Front Lever Challenge', description: 'Static holds and max attempts for front lever.', event_type: 1 },
    { id: 5, name: 'Chicago Pull-Up Classic', description: 'Max reps and weighted pull-up categories.', event_type: 2 },
    { id: 6, name: 'Miami Beach Workout Games', description: 'Outdoor festival with heat-based scheduling.', event_type: 4 },
    { id: 7, name: 'Seattle Planche & Press Series', description: 'Planche holds and weighted dip variations.', event_type: 2 },
    { id: 8, name: 'Austin Strength Collective', description: 'Community meetup with novice and RX divisions.', event_type: 3 },
    { id: 9, name: 'Portland Winter Grind', description: 'Indoor venue; timed skills and endurance.', event_type: 4 },
    { id: 10, name: 'Atlanta Summer Showdown', description: 'Regional championship with live scoring.', event_type: 2 },
    { id: 11, name: 'Phoenix Desert Bar Heroes', description: 'Heat management and hydration protocols enforced.', event_type: 1 },
    { id: 12, name: 'Boston Harbor Hang', description: 'Harbor-side venue; static and max weight events.', event_type: 2 },
    { id: 13, name: 'Nashville Rhythm & Reps', description: 'Music-themed pacing for timed events.', event_type: 3 },
    { id: 14, name: 'Minneapolis Nordic Lifting Fest', description: 'Cold-weather warmup protocols included.', event_type: 4 },
    { id: 15, name: 'Orlando Sunshine Open', description: 'Family-friendly expo with youth demo.', event_type: 1 },
    { id: 16, name: 'Reserved — Empty Event', description: 'No participants linked for delete flow testing.', event_type: 2 },
    { id: 17, name: 'Reserved — Empty Event', description: 'No participants linked for delete flow testing.', event_type: 3 },
    { id: 18, name: 'Tampa Bay Night League', description: 'Evening session under lights.', event_type: 2 },
  ];

  const participants = [
    { id: 1, name: 'Marcus Chen', age: 26, gender: 'male', weight: 72.4, phone: '+1-415-555-0101', country: 'USA', state: 'CA' },
    { id: 2, name: 'Elena Vasquez', age: 24, gender: 'female', weight: 58.2, phone: '+1-503-555-0102', country: 'USA', state: 'OR' },
    { id: 3, name: 'Jordan Blake', age: 29, gender: 'non-binary', weight: 68.0, phone: '+1-206-555-0103', country: 'USA', state: 'WA' },
    { id: 4, name: 'Priya Natarajan', age: 22, gender: 'female', weight: 55.8, phone: '+1-312-555-0104', country: 'USA', state: 'IL' },
    { id: 5, name: 'Diego Morales', age: 31, gender: 'male', weight: 78.5, phone: '+1-305-555-0105', country: 'USA', state: 'FL' },
    { id: 6, name: 'Amelia Foster', age: 27, gender: 'female', weight: 61.3, phone: '+1-617-555-0106', country: 'USA', state: 'MA' },
    { id: 7, name: 'Noah Williams', age: 25, gender: 'male', weight: 74.1, phone: '+1-512-555-0107', country: 'USA', state: 'TX' },
    { id: 8, name: 'Sofia Andersson', age: 23, gender: 'female', weight: 59.0, phone: '+1-720-555-0108', country: 'USA', state: 'CO' },
    { id: 9, name: 'Kwame Osei', age: 28, gender: 'male', weight: 81.2, phone: '+1-404-555-0109', country: 'USA', state: 'GA' },
    { id: 10, name: 'Harper Nguyen', age: 21, gender: 'female', weight: 52.4, phone: '+1-602-555-0110', country: 'USA', state: 'AZ' },
    { id: 11, name: 'Lukas Berg', age: 30, gender: 'male', weight: 76.8, phone: '+1-612-555-0111', country: 'USA', state: 'MN' },
    { id: 12, name: 'Maya Patel', age: 26, gender: 'female', weight: 57.0, phone: '+1-206-555-0112', country: 'USA', state: 'WA' },
    { id: 13, name: 'Ethan Brooks', age: 24, gender: 'male', weight: 70.5, phone: '+1-615-555-0113', country: 'USA', state: 'TN' },
    { id: 14, name: 'Riley Cooper', age: 29, gender: 'non-binary', weight: 66.2, phone: '+1-503-555-0114', country: 'USA', state: 'OR' },
    { id: 15, name: 'Zara Malik', age: 22, gender: 'female', weight: 54.1, phone: '+1-407-555-0115', country: 'USA', state: 'FL' },
    { id: 16, name: 'Owen Fitzgerald', age: 33, gender: 'male', weight: 84.0, phone: '+1-857-555-0116', country: 'USA', state: 'MA' },
    { id: 17, name: 'Chloe Ramirez', age: 20, gender: 'female', weight: 58.9, phone: '+1-415-555-0117', country: 'USA', state: 'CA' },
    { id: 18, name: 'Samir Haddad', age: 27, gender: 'male', weight: 73.0, phone: '+1-206-555-0118', country: 'USA', state: 'WA' },
    { id: 19, name: 'Nina Kowalski', age: 25, gender: 'female', weight: 60.0, phone: '+1-206-555-0119', country: 'USA', state: 'WA' },
    { id: 20, name: 'Trevor Singh', age: 32, gender: 'male', weight: 79.0, phone: '+1-206-555-0120', country: 'USA', state: 'WA' },
    { id: 21, name: 'No activity — delete test', age: 24, gender: 'male', weight: 70.0, phone: '+1-206-555-0121', country: 'USA', state: 'WA' },
    { id: 22, name: 'Avery Collins', age: 23, gender: 'female', weight: 56.0, phone: '+1-206-555-0122', country: 'USA', state: 'WA' },
    { id: 23, name: 'Jamal Rivers', age: 28, gender: 'male', weight: 75.0, phone: '+1-206-555-0123', country: 'USA', state: 'WA' },
    { id: 24, name: 'Isabel Costa', age: 26, gender: 'female', weight: 59.0, phone: '+1-206-555-0124', country: 'USA', state: 'WA' },
    { id: 25, name: 'Viktor Petrov', age: 30, gender: 'male', weight: 82.0, phone: '+1-206-555-0125', country: 'USA', state: 'WA' },
  ];

  const participantsEvents = [
    { participant_id: 1, event_id: 1 },
    { participant_id: 1, event_id: 2 },
    { participant_id: 2, event_id: 1 },
    { participant_id: 2, event_id: 3 },
    { participant_id: 3, event_id: 2 },
    { participant_id: 3, event_id: 4 },
    { participant_id: 4, event_id: 5 },
    { participant_id: 4, event_id: 10 },
    { participant_id: 5, event_id: 6 },
    { participant_id: 5, event_id: 18 },
    { participant_id: 6, event_id: 7 },
    { participant_id: 1, event_id: 12 },
    { participant_id: 7, event_id: 8 },
    { participant_id: 1, event_id: 8 },
    { participant_id: 8, event_id: 9 },
    { participant_id: 9, event_id: 10 },
    { participant_id: 10, event_id: 11 },
    { participant_id: 11, event_id: 14 },
    { participant_id: 12, event_id: 1 },
    { participant_id: 13, event_id: 13 },
    { participant_id: 14, event_id: 5 },
    { participant_id: 15, event_id: 15 },
    { participant_id: 16, event_id: 12 },
    { participant_id: 17, event_id: 1 },
    { participant_id: 18, event_id: 4 },
    { participant_id: 19, event_id: 1 },
    { participant_id: 20, event_id: 2 },
    { participant_id: 22, event_id: 1 },
    { participant_id: 23, event_id: 1 },
    { participant_id: 24, event_id: 2 },
    { participant_id: 25, event_id: 3 },
    { participant_id: 21, event_id: 16 },
  ];

  const activities = [
    { event_id: 1, participant_id: 1, attempt_id: 1, weight: 45.0, type_of_activity: 'pull up', reps: null, time: null, is_success: true, is_deleted: false },
    { event_id: 1, participant_id: 1, attempt_id: 2, weight: 52.5, type_of_activity: 'pull up', reps: null, time: null, is_success: true, is_deleted: false },
    { event_id: 1, participant_id: 1, attempt_id: 3, weight: 55.0, type_of_activity: 'pull up', reps: null, time: null, is_success: false, is_deleted: false },
    { event_id: 2, participant_id: 1, attempt_id: 1, weight: null, type_of_activity: 'front lever', reps: null, time: 42, is_success: true, is_deleted: false },
    { event_id: 3, participant_id: 2, attempt_id: 1, weight: null, type_of_activity: 'muscle up', reps: null, time: 38, is_success: true, is_deleted: false },
    { event_id: 4, participant_id: 3, attempt_id: 1, weight: null, type_of_activity: 'front lever', reps: null, time: 35, is_success: true, is_deleted: false },
    { event_id: 5, participant_id: 4, attempt_id: 1, weight: 40.0, type_of_activity: 'pull up', reps: null, time: null, is_success: true, is_deleted: false },
    { event_id: 6, participant_id: 5, attempt_id: 1, weight: null, type_of_activity: 'dips', reps: null, time: 120, is_success: true, is_deleted: false },
    { event_id: 7, participant_id: 6, attempt_id: 1, weight: 25.0, type_of_activity: 'dips', reps: null, time: null, is_success: true, is_deleted: false },
    { event_id: 8, participant_id: 7, attempt_id: 1, weight: null, type_of_activity: 'muscle up', reps: null, time: 45, is_success: true, is_deleted: false },
    { event_id: 9, participant_id: 8, attempt_id: 1, weight: null, type_of_activity: 'squat', reps: null, time: 180, is_success: true, is_deleted: false },
    { event_id: 10, participant_id: 9, attempt_id: 1, weight: 60.0, type_of_activity: 'pull up', reps: null, time: null, is_success: true, is_deleted: false },
    { event_id: 11, participant_id: 10, attempt_id: 1, weight: null, type_of_activity: 'front lever', reps: null, time: 28, is_success: true, is_deleted: false },
    { event_id: 12, participant_id: 16, attempt_id: 1, weight: 35.0, type_of_activity: 'pull up', reps: null, time: null, is_success: true, is_deleted: false },
    { event_id: 1, participant_id: 12, attempt_id: 1, weight: 42.5, type_of_activity: 'pull up', reps: null, time: null, is_success: true, is_deleted: false },
    { event_id: 1, participant_id: 17, attempt_id: 1, weight: 50.0, type_of_activity: 'pull up', reps: null, time: null, is_success: true, is_deleted: false },
    { event_id: 1, participant_id: 19, attempt_id: 1, weight: 47.5, type_of_activity: 'pull up', reps: null, time: null, is_success: true, is_deleted: false },
    { event_id: 1, participant_id: 20, attempt_id: 1, weight: 48.0, type_of_activity: 'pull up', reps: null, time: null, is_success: true, is_deleted: false },
  ];

  const users = [
    { id: 1, name: 'demo@gmail.com', password: 'demo123', password_hash: '$2b$12$mockhashnotused' },
    { id: 2, name: 'test', password: 'test', password_hash: '$2b$12$mockhashnotused' },
  ];

  const pendingRegistrations = [
    { id: 1, email: 'alex.rowe@example.com', full_name: 'Alex Rowe', created_at: '2026-01-12T08:00:00Z' },
    { id: 2, email: 'sam.lee@example.com', full_name: 'Sam Lee', created_at: '2026-01-14T09:30:00Z' },
  ];

  const tokenToUserId = new Map();

  return {
    eventTypes,
    events,
    participants,
    participantsEvents,
    activities,
    users,
    pendingRegistrations,
    tokenToUserId,
    counters: {
      event: 19,
      participant: 26,
      participantEvent: 1000,
      activity: 19,
      user: 3,
      pending: 3,
    },
  };
}

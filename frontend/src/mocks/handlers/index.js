import { authHandlers } from './auth.js';
import { systemHandlers } from './system.js';
import { eventsHandlers } from './events.js';
import { participantsHandlers } from './participants.js';
import { activityHandlers } from './activity.js';

export const handlers = [
  ...systemHandlers,
  ...authHandlers,
  ...eventsHandlers,
  ...participantsHandlers,
  ...activityHandlers,
];

import { http, HttpResponse } from 'msw';
import { delayGet, delayMut } from '../delays.js';

export const systemHandlers = [
  http.get(({ request }) => {
    const url = new URL(request.url);
    return url.pathname === '/' || url.pathname === '';
  }, async () => {
    await delayGet();
    return HttpResponse.json({ message: 'Street Lifting Competition API - v2.0.0' });
  }),

  http.post('*/sheets_sync/sync', async () => {
    await delayMut();
    return HttpResponse.json({
      message: 'Sheets synced successfully',
      participants_added: 0,
      associations_added: 0,
    });
  }),
];

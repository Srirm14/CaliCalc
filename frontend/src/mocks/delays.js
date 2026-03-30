import { delay } from 'msw';

/** GET-style handlers: 300–600 ms */
export async function delayGet() {
  await delay(300 + Math.random() * 300);
}

/** POST/PUT/PATCH/DELETE: 200–400 ms */
export async function delayMut() {
  await delay(200 + Math.random() * 200);
}

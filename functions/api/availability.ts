import { freeSlots } from '../../src/app/booking';
import { busyIntervals, Env } from '../_lib/calendar';

export const onRequestGet = async ({ env }: { env: Env }): Promise<Response> => {
  try {
    const now = new Date();
    return Response.json(freeSlots(await busyIntervals(env, now), now), {
      headers: { 'cache-control': 'no-store' },
    });
  } catch (error) {
    console.error(error);
    return Response.json({ error: 'Agenda indisponível no momento.' }, { status: 502 });
  }
};

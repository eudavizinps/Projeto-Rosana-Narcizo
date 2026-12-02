import { depositFor, estimate, freeSlots, SERVICES, SLOT_HOURS, slotStart } from '../../src/app/booking';
import { busyIntervals, createEvent, Env } from '../_lib/calendar';

const brl = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const fail = (error: string, status: number) => Response.json({ error }, { status });
const clean = (value: unknown, max: number) => String(value ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, max);

export const onRequestPost = async ({ request, env }: { request: Request; env: Env }): Promise<Response> => {
  const body = await request.json<Record<string, unknown>>().catch(() => null);
  if (!body) return fail('Requisição inválida.', 400);

  const service = clean(body['service'], 60);
  const date = clean(body['date'], 10);
  const time = clean(body['time'], 5);
  const name = clean(body['name'], 80);
  const whatsapp = clean(body['whatsapp'], 20).replace(/\D/g, '');
  const place = clean(body['place'], 120);
  const people = Number(body['people']);

  if (!(service in SERVICES) || !Number.isInteger(people) || people < 1 || people > 20) return fail('Dados do serviço inválidos.', 400);
  if (name.length < 2 || whatsapp.length < 10 || whatsapp.length > 13) return fail('Informe nome e WhatsApp válidos.', 400);

  try {
    const now = new Date();
    if (!freeSlots(await busyIntervals(env, now), now)[date]?.includes(time)) {
      return fail('Esse horário acabou de ser ocupado. Escolha outro.', 409);
    }
    const total = estimate(service, people);
    const start = slotStart(date, time);
    // shortcut: conferir e criar não é atômico; dois cliques no mesmo segundo podem duplicar. Aceitável para o volume atual.
    await createEvent(env, {
      summary: `[Aguardando sinal] ${service} · ${name}`,
      description: [
        `Cliente: ${name}`,
        `WhatsApp: ${whatsapp}`,
        `Local: ${place || '—'}`,
        `Pessoas: ${people}`,
        `Valor estimado: ${brl(total)}`,
        `Sinal (20%): ${brl(depositFor(total))}`,
      ].join('\n'),
      start,
      end: new Date(start.getTime() + SLOT_HOURS * 3_600_000),
    });
    return Response.json({ total, deposit: depositFor(total) });
  } catch (error) {
    console.error(error);
    return fail('Não foi possível concluir o agendamento. Tente novamente.', 502);
  }
};

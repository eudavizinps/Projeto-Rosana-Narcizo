// Regras de agendamento compartilhadas entre o site (Angular) e as Functions (functions/api).
// PENDENTE com a Rosana: preços reais, horários de atendimento, dias de folga, duração por serviço.

export const DEPOSIT_RATE = 0.2;
export const SERVICES: Record<string, number> = {
  'Maquiagem': 350,
  'Penteado': 300,
  'Produção completa para noiva': 1890,
  'Madrinhas & Convidadas': 280,
};
export const SLOT_TIMES = ['07:00', '09:00', '11:00', '14:00', '16:00'];
export const SLOT_HOURS = 2;
export const HORIZON_DAYS = 90;
export const MIN_LEAD_HOURS = 48;

// shortcut: fuso fixo -03:00 (Brasil não tem horário de verão desde 2019), revisar se isso mudar.
const TZ = '-03:00';
const HOUR = 3_600_000;

export interface Busy { start: string; end: string }
export type Availability = Record<string, string[]>;

export const estimate = (service: string, people: number): number => (SERVICES[service] ?? 0) * people;
export const depositFor = (total: number): number => Math.round(total * DEPOSIT_RATE * 100) / 100;

export const slotStart = (date: string, time: string): Date => new Date(`${date}T${time}:00${TZ}`);

/** Datas (YYYY-MM-DD) → horários livres. Dias sem nenhum horário livre ficam de fora. */
export function freeSlots(busy: Busy[], now: Date): Availability {
  const intervals = busy.map(b => [Date.parse(b.start), Date.parse(b.end)]);
  const todayBr = new Date(now.getTime() - 3 * HOUR);
  const result: Availability = {};
  for (let i = 0; i <= HORIZON_DAYS; i++) {
    const date = new Date(todayBr.getTime() + i * 24 * HOUR).toISOString().slice(0, 10);
    const free = SLOT_TIMES.filter(time => {
      const start = slotStart(date, time).getTime();
      const end = start + SLOT_HOURS * HOUR;
      return start >= now.getTime() + MIN_LEAD_HOURS * HOUR && !intervals.some(([s, e]) => s < end && e > start);
    });
    if (free.length) result[date] = free;
  }
  return result;
}

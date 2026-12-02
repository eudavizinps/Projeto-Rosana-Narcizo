import { depositFor, estimate, freeSlots } from './booking';

describe('booking', () => {
  const now = new Date('2026-12-01T12:00:00-03:00');

  it('calcula o sinal de 20%', () => {
    expect(depositFor(1890)).toBe(378);
    expect(estimate('Maquiagem', 2)).toBe(700);
    expect(estimate('inexistente', 2)).toBe(0);
  });

  it('não oferece datas dentro da antecedência mínima', () => {
    const slots = freeSlots([], now);
    expect(slots['2026-12-01']).toBeUndefined();
    expect(slots['2026-12-02']).toBeUndefined();
    expect(slots['2026-12-04']).toBeDefined();
  });

  it('remove horários que conflitam com a agenda e mantém os demais', () => {
    const busy = [{ start: '2026-12-10T09:00:00-03:00', end: '2026-12-10T11:00:00-03:00' }];
    expect(freeSlots(busy, now)['2026-12-10']).toEqual(['07:00', '11:00', '14:00', '16:00']);
  });

  it('um evento que invade o horário vizinho também bloqueia', () => {
    const busy = [{ start: '2026-12-10T10:00:00-03:00', end: '2026-12-10T12:00:00-03:00' }];
    expect(freeSlots(busy, now)['2026-12-10']).toEqual(['07:00', '14:00', '16:00']);
  });

  it('dia inteiro ocupado some da lista', () => {
    const busy = [{ start: '2026-12-10T00:00:00-03:00', end: '2026-12-11T00:00:00-03:00' }];
    expect(freeSlots(busy, now)['2026-12-10']).toBeUndefined();
  });
});

import { Component, ElementRef, HostListener, computed, effect, inject, signal, viewChild } from '@angular/core';
import { BudgetModalService } from '../../budget-modal.service';
import { Availability, DEPOSIT_RATE, SERVICES, depositFor, estimate } from '../../booking';

type Status = 'loading' | 'ready' | 'sending' | 'done' | 'error';

@Component({ selector: 'app-budget-dialog', templateUrl: './budget-dialog.html' })
export class BudgetDialogComponent {
  readonly budget = inject(BudgetModalService);
  readonly closeButton = viewChild<ElementRef<HTMLButtonElement>>('closeButton');

  readonly services = Object.keys(SERVICES);
  readonly depositPercent = DEPOSIT_RATE * 100;
  readonly availability = signal<Availability>({});
  readonly status = signal<Status>('loading');
  readonly error = signal('');
  readonly service = signal('');
  readonly date = signal('');
  readonly time = signal('');
  readonly name = signal('');
  readonly whatsapp = signal('');
  readonly place = signal('');
  readonly people = signal(1);

  readonly dates = computed(() => Object.keys(this.availability()));
  readonly times = computed(() => this.availability()[this.date()] ?? []);
  readonly total = computed(() => estimate(this.service(), this.people()));
  readonly deposit = computed(() => depositFor(this.total()));
  readonly canSubmit = computed(() =>
    this.status() !== 'sending' && !!this.service() && !!this.time() &&
    this.name().trim().length >= 2 && this.whatsapp().replace(/\D/g, '').length >= 10 && this.people() >= 1);

  constructor() {
    effect(() => {
      if (!this.budget.isOpen()) return;
      this.closeButton()?.nativeElement.focus();
      this.date.set(''); this.time.set(''); this.service.set('');
      void this.loadAvailability();
    });
  }

  formatDate(date: string): string {
    return new Date(`${date}T12:00:00`).toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: 'long', year: 'numeric' });
  }

  formatMoney(value: number): string {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  pickDate(date: string): void {
    this.date.set(date);
    this.time.set('');
  }

  async loadAvailability(): Promise<void> {
    this.status.set('loading');
    this.error.set('');
    try {
      const res = await fetch('/api/availability');
      if (!res.ok) throw new Error();
      this.availability.set(await res.json());
      this.status.set('ready');
    } catch {
      this.error.set('Não foi possível carregar os horários disponíveis. Tente novamente em instantes.');
      this.status.set('error');
    }
  }

  async submit(): Promise<void> {
    if (!this.canSubmit()) return;
    this.status.set('sending');
    this.error.set('');
    let message = '';
    try {
      const res = await fetch('/api/book', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          service: this.service(), date: this.date(), time: this.time(), name: this.name(),
          whatsapp: this.whatsapp(), place: this.place(), people: this.people(),
        }),
      });
      if (res.ok) { this.status.set('done'); return; }
      message = (await res.json().catch(() => null))?.error ?? 'Não foi possível concluir o agendamento.';
    } catch {
      message = 'Sem conexão. Verifique sua internet e tente novamente.';
    }
    await this.loadAvailability(); // atualiza a lista: o horário pode ter sido ocupado por outra cliente
    this.date.set(''); this.time.set('');
    this.error.set(message);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void { this.budget.close(); }

  @HostListener('document:keydown.tab', ['$event'])
  onTab(event: Event): void {
    if (!this.budget.isOpen()) return;
    const keyboardEvent = event as KeyboardEvent;
    const dialog = this.closeButton()?.nativeElement.closest('[role="dialog"]');
    const controls = Array.from(dialog?.querySelectorAll<HTMLElement>('button:not([disabled]), input, select:not([disabled]), a[href]') ?? []);
    if (!controls.length) return;
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (keyboardEvent.shiftKey && document.activeElement === first) {
      keyboardEvent.preventDefault();
      last.focus();
    } else if (!keyboardEvent.shiftKey && document.activeElement === last) {
      keyboardEvent.preventDefault();
      first.focus();
    }
  }
}

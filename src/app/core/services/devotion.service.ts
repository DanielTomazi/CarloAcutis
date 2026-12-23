import { Injectable, computed, signal } from '@angular/core';
import { readStorage, writeStorage } from './storage';

export type Practice = 'prayers' | 'reflections' | 'communions';

interface DailyCount {
  date: string;
  counts: Record<Practice, number>;
}

const NOVENA_DAYS = 9;
const today = () => new Date().toDateString();
const emptyDay = (): DailyCount => ({
  date: today(),
  counts: { prayers: 0, reflections: 0, communions: 0 },
});

/** Práticas de devoção guardadas no navegador: contadores diários e novena. */
@Injectable({ providedIn: 'root' })
export class DevotionService {
  private readonly day = signal<DailyCount>(this.loadDay());
  private readonly novenaDates = signal<string[]>(readStorage<string[]>('novena', []));

  readonly counts = computed(() => this.day().counts);
  readonly novenaDone = computed(() => this.novenaDates().length);
  readonly novenaComplete = computed(() => this.novenaDone() >= NOVENA_DAYS);
  readonly litToday = computed(() => this.novenaDates().at(-1) === this.day().date);

  increment(practice: Practice): number {
    this.refresh();
    const { date, counts } = this.day();
    const total = counts[practice] + 1;
    this.day.set({ date, counts: { ...counts, [practice]: total } });
    writeStorage('devotion', this.day());
    return total;
  }

  /** Acende a vela do dia. Só uma por dia, como em uma novena rezada de verdade. */
  lightCandle(): boolean {
    this.refresh();
    if (this.litToday() || this.novenaComplete()) return false;
    this.saveNovena([...this.novenaDates(), today()]);
    return true;
  }

  restartNovena(): void {
    this.saveNovena([]);
  }

  private saveNovena(dates: string[]): void {
    this.novenaDates.set(dates);
    writeStorage('novena', dates);
  }

  private refresh(): void {
    if (this.day().date !== today()) this.day.set(emptyDay());
  }

  private loadDay(): DailyCount {
    const saved = readStorage<DailyCount>('devotion', emptyDay());
    return saved.date === today() ? saved : emptyDay();
  }
}

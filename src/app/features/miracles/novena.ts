import { Component, inject } from '@angular/core';
import { DevotionService } from '../../core/services/devotion.service';
import { ToastService } from '../../core/services/toast.service';
import { Icon } from '../../shared/components/icon';

/** Nove velas, uma por dia. O progresso fica salvo no navegador. */
@Component({
  selector: 'app-novena',
  imports: [Icon],
  template: `
    <div
      class="candles"
      role="img"
      [attr.aria-label]="devotion.novenaDone() + ' de 9 velas acesas'"
    >
      @for (day of days; track day) {
        <div
          class="candle"
          [class.is-lit]="day <= devotion.novenaDone()"
          [style.--h]="heights[day - 1] + 'px'"
          [style.--d]="day * -0.37 + 's'"
        >
          <i class="flame"></i><i class="wax"></i><span>{{ day }}</span>
        </div>
      }
    </div>
    <div class="panel">
      <p>
        @if (devotion.novenaComplete()) {
          Novena concluída. Que São Carlo interceda por você.
        } @else if (devotion.litToday()) {
          Vela de hoje acesa. Volte amanhã para o dia {{ devotion.novenaDone() + 1 }}.
        } @else if (devotion.novenaDone()) {
          Você está no dia {{ devotion.novenaDone() + 1 }} da novena.
        } @else {
          Reze a oração e acenda a primeira vela.
        }
      </p>
      <div class="buttons">
        @if (!devotion.novenaComplete()) {
          <button type="button" class="btn" (click)="light()" [disabled]="devotion.litToday()">
            <app-icon name="flame" [size]="18" /> Acender a vela de hoje
          </button>
        }
        @if (devotion.novenaDone()) {
          <button type="button" class="btn btn--ghost" (click)="devotion.restartNovena()">
            Recomeçar
          </button>
        }
      </div>
    </div>
  `,
  styleUrl: './novena.scss',
})
export class Novena {
  protected readonly devotion = inject(DevotionService);
  private readonly toast = inject(ToastService);
  protected readonly days = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  protected readonly heights = [92, 118, 104, 134, 150, 128, 110, 122, 96];

  protected light(): void {
    if (!this.devotion.lightCandle()) return;
    const day = this.devotion.novenaDone();
    this.toast.show(day === 9 ? 'Nona vela acesa. Novena concluída!' : `Vela do dia ${day} acesa.`);
  }
}

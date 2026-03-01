import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { getStatus } from '../tools';
import { StationVM } from '../dashboard.component';

export type StationCardInput = Readonly<
  Omit<StationVM, 'region'> & {
    currentConsumption: number;
    loadPercent: number;
  }
>;

@Component({
  selector: 'station-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card">
      <h3>{{ station().name }}</h3>

      <p>Consommation: {{ station().currentConsumption | number: '1.0-0' }} MW</p>
      <p>Capacité: {{ station().capacityMW }} MW</p>
      <p>Charge: {{ station().loadPercent | number: '1.0-0' }}%</p>

      <div class="status">{{ getStatus(station().loadPercent) }}</div>
    </div>
  `,
  styles: [
    `
      .card {
        border: 1px solid #ddd;
        border-radius: 8px;
        padding: 16px;
        margin: 8px;
      }
    `,
  ],
})
export class StationCardComponent {
  station = input.required<StationCardInput>();

  protected readonly getStatus = getStatus;
}

import { Component, computed, inject, Signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EnergyReading, PowerStation } from './models';
import { EnergyService } from './energy.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { scan } from 'rxjs';
import { StationCardComponent } from './card/station-card.component';

export type StationVM = PowerStation & {
  currentConsumption: number;
  loadPercent: number;
};

type RegionSummary = {
  region: string;
  totalConsumption: number;
  totalCapacity: number;
  loadPercent: number;
};

@Component({
  templateUrl: './dashboard.component.html',
  styles: `
    .cards {
      display: flex;
      flex-wrap: wrap;
    }
  `,
  imports: [CommonModule, StationCardComponent],
  providers: [EnergyService],
})
export class DashboardComponent {
  private readonly energyService = inject(EnergyService);

  stations = toSignal(this.energyService.getStations(), { initialValue: [] as PowerStation[] });

  private readingsState: Signal<Record<string, EnergyReading>> = toSignal(
    this.energyService.getLiveReadings().pipe(
      scan(
        (acc, reading: EnergyReading) => {
          acc[reading.stationId] = reading;
          return { ...acc };
        },
        {} as Record<string, EnergyReading>,
      ),
    ),
    { initialValue: {} as Record<string, EnergyReading> },
  );

  stationVMs = computed<StationVM[]>(() => {
    const stations = this.stations();
    const readings = this.readingsState();

    return stations.map((station) => {
      const reading = readings[station.id];
      const consumption = reading?.consumptionMW ?? 0;
      const load = (consumption / station.capacityMW) * 100;

      return {
        ...station,
        currentConsumption: consumption,
        loadPercent: load,
      };
    });
  });

  regionSummary = computed<RegionSummary[]>(() => {
    const stations = this.stationVMs();
    const regions: Record<string, RegionSummary> = {};

    for (const station of stations) {
      if (!regions[station.region]) {
        regions[station.region] = {
          region: station.region,
          totalConsumption: 0,
          totalCapacity: 0,
          loadPercent: 0,
        };
      }

      regions[station.region].totalConsumption += station.currentConsumption;
      regions[station.region].totalCapacity += station.capacityMW;
    }

    return Object.values(regions).map((region) => ({
      ...region,
      loadPercent: (region.totalConsumption / region.totalCapacity) * 100,
    }));
  });

  overloadedStations = computed(() => this.stationVMs().filter((s) => s.loadPercent > 95));
}

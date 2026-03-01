import { inject, Injectable } from '@angular/core';
import { catchError, EMPTY, map, Observable, of, shareReplay, switchMap, timer } from 'rxjs';
import { EnergyReading, PowerStation } from './models';
import { HttpClient } from '@angular/common/http';

@Injectable()
export class EnergyService {
  private readonly http = inject(HttpClient);

  private readonly stations$ = this.http.get<PowerStation[]>('/api/power-stations.json').pipe(
    catchError(() => of([] as PowerStation[])),
    shareReplay({ bufferSize: 1, refCount: false }),
  );

  getStations(): Observable<PowerStation[]> {
    return this.stations$;
  }

  getLiveReadings(): Observable<EnergyReading> {
    return this.stations$.pipe(
      switchMap((stations) => {
        if (stations.length === 0) return EMPTY;

        return timer(0, 1000).pipe(
          map(() => {
            const station = stations[Math.floor(Math.random() * stations.length)];

            return {
              stationId: station.id,
              timestamp: Date.now(),
              consumptionMW: Math.random() * station.capacityMW,
            };
          }),
        );
      }),
    );
  }
}

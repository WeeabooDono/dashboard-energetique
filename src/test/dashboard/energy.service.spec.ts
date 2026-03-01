import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { EnergyService } from '../../app/dashboard/energy.service';
import type { PowerStation } from '../../app/dashboard/models';

describe('EnergyService', () => {
  let service: EnergyService;
  let httpMock: HttpTestingController;

  const stationsMock: PowerStation[] = [
    { id: '1', name: 'Solar One', region: 'Nord', capacityMW: 100 },
    { id: '2', name: 'Wind Alpha', region: 'Nord', capacityMW: 150 },
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [EnergyService, provideHttpClient(), provideHttpClientTesting()],
    });

    service = TestBed.inject(EnergyService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('getStations() should GET /api/power-stations.json and return stations', () => {
    let result: PowerStation[] | undefined;

    service.getStations().subscribe((stations) => {
      result = stations;
    });

    const req = httpMock.expectOne('/api/power-stations.json');
    expect(req.request.method).toBe('GET');
    req.flush(stationsMock);

    expect(result).toEqual(stationsMock);
  });

  it('getStations() should return [] when the HTTP request fails', () => {
    let result: PowerStation[] | undefined;

    service.getStations().subscribe((stations) => {
      result = stations;
    });

    const req = httpMock.expectOne('/api/power-stations.json');
    req.flush('Boom', { status: 500, statusText: 'Server Error' });

    expect(result).toEqual([]);
  });
});

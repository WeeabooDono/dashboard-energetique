export interface PowerStation {
  id: string;
  name: string;
  region: string;
  capacityMW: number;
}

export interface EnergyReading {
  stationId: string;
  timestamp: number;
  consumptionMW: number;
}

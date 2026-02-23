export type VehicleStatus = 'Owned' | 'Sold' | 'Project' | 'Track Car' | 'Daily Driver';

export interface FuelEntry {
  id: string;
  date: string;
  odometerMiles?: number;
  fuelGallons?: number;
  fuelCost?: number;
  station?: string;
}

export interface MaintenanceEntry {
  id: string;
  date: string;
  serviceType: string;
  cost?: number;
  mileageMiles?: number;
  notes?: string;
}

export interface Vehicle {
  id: string;
  imageBase64?: string;
  manufacturer: string;
  model: string;
  year: number;
  currentMileageMiles?: number;
  purchasePrice?: number;
  status: VehicleStatus;
  vin?: string;
  color?: string;
  transmission?: string;
  engineType?: string;
  purchaseDate?: string;
  notes?: string;
  soldPrice?: number;
  soldDate?: string;
  fuelEntries: FuelEntry[];
  maintenanceEntries: MaintenanceEntry[];
  createdAt: string;
  updatedAt: string;
}

export interface TimeFilter {
  preset: '30d' | '90d' | '1y' | 'all' | 'custom';
  from?: string;
  to?: string;
}

export interface GarageStats {
  totalVehicles: number;
  totalMileageMiles: number;
  totalInvested: number;
  totalFuelCost: number;
  totalMaintenanceCost: number;
  allInCost: number;
  averageMpg?: number;
}

export type UnitSystem = 'imperial' | 'metric';
export type ThemeMode = 'dark' | 'light';

export interface FuelPricePreset {
  id: string;
  name: string;
  pricePerGallon: number;
}

export interface GarageSettings {
  unitSystem: UnitSystem;
  speedUnit: 'mph' | 'kph';
  theme: ThemeMode;
  fuelPricePresets: FuelPricePreset[];
}

export interface GarageData {
  vehicles: Vehicle[];
  settings: GarageSettings;
}

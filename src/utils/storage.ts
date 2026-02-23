import type { GarageData } from '../models/types';

const STORAGE_KEY = 'my-garage-v1';

export const defaultGarageData: GarageData = {
  vehicles: [],
  settings: {
    unitSystem: 'imperial',
    speedUnit: 'mph',
    theme: 'dark',
    fuelPricePresets: [
      { id: 'regular', name: 'Regular', pricePerGallon: 3.89 },
      { id: 'premium', name: 'Premium', pricePerGallon: 4.49 }
    ]
  }
};

export const loadGarageData = (): GarageData => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultGarageData;
    const parsed = JSON.parse(raw) as GarageData;
    return {
      ...defaultGarageData,
      ...parsed,
      settings: { ...defaultGarageData.settings, ...parsed.settings }
    };
  } catch {
    return defaultGarageData;
  }
};

export const saveGarageData = (data: GarageData): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const exportGarageJson = (data: GarageData): string => JSON.stringify(data, null, 2);

export const importGarageJson = (raw: string): GarageData | null => {
  try {
    const parsed = JSON.parse(raw) as GarageData;
    if (!Array.isArray(parsed.vehicles) || !parsed.settings) return null;
    return {
      vehicles: parsed.vehicles,
      settings: {
        ...defaultGarageData.settings,
        ...parsed.settings,
        fuelPricePresets: parsed.settings.fuelPricePresets ?? defaultGarageData.settings.fuelPricePresets
      }
    };
  } catch {
    return null;
  }
};

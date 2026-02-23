import type { UnitSystem } from '../models/types';

const MILES_TO_KM = 1.609344;
const GALLONS_TO_LITERS = 3.785411784;

export const milesToDisplay = (miles: number, unit: UnitSystem): number =>
  unit === 'metric' ? miles * MILES_TO_KM : miles;

export const displayToMiles = (distance: number, unit: UnitSystem): number =>
  unit === 'metric' ? distance / MILES_TO_KM : distance;

export const gallonsToDisplay = (gallons: number, unit: UnitSystem): number =>
  unit === 'metric' ? gallons * GALLONS_TO_LITERS : gallons;

export const displayToGallons = (amount: number, unit: UnitSystem): number =>
  unit === 'metric' ? amount / GALLONS_TO_LITERS : amount;

export const distanceLabel = (unit: UnitSystem): string => (unit === 'metric' ? 'km' : 'mi');

export const fuelLabel = (unit: UnitSystem): string => (unit === 'metric' ? 'L' : 'gal');

export const efficiencyLabel = (unit: UnitSystem): string => (unit === 'metric' ? 'km/L' : 'MPG');

export const toEfficiencyDisplay = (mpg: number, unit: UnitSystem): number =>
  unit === 'metric' ? mpg * (MILES_TO_KM / GALLONS_TO_LITERS) : mpg;

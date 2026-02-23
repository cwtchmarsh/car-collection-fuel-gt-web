import type { FuelEntry, GarageStats, TimeFilter, UnitSystem, Vehicle } from '../models/types';
import { toEfficiencyDisplay } from './units';

const asDate = (value?: string): Date | null => {
  if (!value) return null;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
};

const inRange = (value: string | undefined, filter: TimeFilter): boolean => {
  if (!value) return filter.preset === 'all';
  if (filter.preset === 'all') return true;
  const current = asDate(value);
  if (!current) return false;

  let from: Date;
  const now = new Date();
  if (filter.preset === 'custom') {
    from = asDate(filter.from) ?? new Date(0);
  } else {
    const days = filter.preset === '30d' ? 30 : filter.preset === '90d' ? 90 : 365;
    from = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);
  }
  const to = filter.preset === 'custom' ? asDate(filter.to) ?? now : now;
  return current >= from && current <= to;
};

const sortFuelEntries = (entries: FuelEntry[]): FuelEntry[] =>
  [...entries].sort((a, b) => (asDate(a.date)?.getTime() ?? 0) - (asDate(b.date)?.getTime() ?? 0));

export interface VehicleAnalytics {
  totalFuelCost: number;
  totalMaintenanceCost: number;
  totalCost: number;
  milesDriven?: number;
  mpg?: number;
  efficiencyDisplay?: number;
  costPerMile?: number;
  longestRangeTank?: number;
  mostExpensiveFillUp?: number;
  fuelTrend: { date: string; cost: number; mpg?: number; odometerMiles?: number }[];
  monthlyOwnershipCost: { month: string; fuel: number; maintenance: number; total: number }[];
  serviceFrequencyTimeline: { date: string; count: number }[];
  profitOrLoss?: number;
}

export const getVehicleAnalytics = (vehicle: Vehicle, filter: TimeFilter, units: UnitSystem): VehicleAnalytics => {
  const filteredFuel = vehicle.fuelEntries.filter((f) => inRange(f.date, filter));
  const filteredServices = vehicle.maintenanceEntries.filter((m) => inRange(m.date, filter));

  const fuelTrend = sortFuelEntries(filteredFuel).map((entry, idx, arr) => {
    const prev = arr[idx - 1];
    const deltaMiles = entry.odometerMiles !== undefined && prev?.odometerMiles !== undefined
      ? entry.odometerMiles - prev.odometerMiles
      : undefined;
    const mpg = deltaMiles !== undefined && entry.fuelGallons && entry.fuelGallons > 0
      ? deltaMiles / entry.fuelGallons
      : undefined;
    return {
      date: entry.date,
      cost: entry.fuelCost ?? 0,
      mpg,
      odometerMiles: entry.odometerMiles
    };
  });

  const totalFuelCost = filteredFuel.reduce((sum, item) => sum + (item.fuelCost ?? 0), 0);
  const totalMaintenanceCost = filteredServices.reduce((sum, item) => sum + (item.cost ?? 0), 0);
  const totalCost = (vehicle.purchasePrice ?? 0) + totalFuelCost + totalMaintenanceCost;

  const odometers = fuelTrend.map((point) => point.odometerMiles).filter((n): n is number => n !== undefined);
  const milesDriven = odometers.length >= 2 ? Math.max(...odometers) - Math.min(...odometers) : undefined;

  const mpgCandidates = fuelTrend.map((t) => t.mpg).filter((n): n is number => n !== undefined && n > 0);
  const mpg = mpgCandidates.length ? mpgCandidates.reduce((a, b) => a + b, 0) / mpgCandidates.length : undefined;

  const costPerMile = milesDriven && milesDriven > 0 ? (totalFuelCost + totalMaintenanceCost) / milesDriven : undefined;

  const ranges = sortFuelEntries(filteredFuel)
    .map((entry, idx, arr) => {
      const prev = arr[idx - 1];
      if (!entry.odometerMiles || !prev?.odometerMiles) return undefined;
      const delta = entry.odometerMiles - prev.odometerMiles;
      return delta > 0 ? delta : undefined;
    })
    .filter((n): n is number => n !== undefined);

  const longestRangeTank = ranges.length ? Math.max(...ranges) : undefined;
  const mostExpensiveFillUp = filteredFuel.length
    ? Math.max(...filteredFuel.map((entry) => entry.fuelCost ?? 0))
    : undefined;

  const ownershipByMonth = new Map<string, { fuel: number; maintenance: number }>();
  filteredFuel.forEach((f) => {
    const d = asDate(f.date);
    if (!d) return;
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const prev = ownershipByMonth.get(key) ?? { fuel: 0, maintenance: 0 };
    prev.fuel += f.fuelCost ?? 0;
    ownershipByMonth.set(key, prev);
  });
  filteredServices.forEach((m) => {
    const d = asDate(m.date);
    if (!d) return;
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const prev = ownershipByMonth.get(key) ?? { fuel: 0, maintenance: 0 };
    prev.maintenance += m.cost ?? 0;
    ownershipByMonth.set(key, prev);
  });

  const monthlyOwnershipCost = [...ownershipByMonth.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, values]) => ({ month, fuel: values.fuel, maintenance: values.maintenance, total: values.fuel + values.maintenance }));

  const serviceFrequencyTimeline = filteredServices
    .map((entry) => ({ date: entry.date, count: 1 }))
    .sort((a, b) => a.date.localeCompare(b.date));

  const profitOrLoss = vehicle.status === 'Sold' && vehicle.soldPrice !== undefined
    ? vehicle.soldPrice - (vehicle.purchasePrice ?? 0) - totalFuelCost - totalMaintenanceCost
    : undefined;

  return {
    totalFuelCost,
    totalMaintenanceCost,
    totalCost,
    milesDriven,
    mpg,
    efficiencyDisplay: mpg ? toEfficiencyDisplay(mpg, units) : undefined,
    costPerMile,
    longestRangeTank,
    mostExpensiveFillUp,
    fuelTrend,
    monthlyOwnershipCost,
    serviceFrequencyTimeline,
    profitOrLoss
  };
};

export const buildGarageStats = (vehicles: Vehicle[], units: UnitSystem): GarageStats => {
  let totalMileageMiles = 0;
  let totalInvested = 0;
  let totalFuelCost = 0;
  let totalMaintenanceCost = 0;
  const mpgPool: number[] = [];

  vehicles.forEach((vehicle) => {
    totalMileageMiles += vehicle.currentMileageMiles ?? 0;
    totalInvested += vehicle.purchasePrice ?? 0;
    const analytics = getVehicleAnalytics(vehicle, { preset: 'all' }, units);
    totalFuelCost += analytics.totalFuelCost;
    totalMaintenanceCost += analytics.totalMaintenanceCost;
    if (analytics.mpg) mpgPool.push(analytics.mpg);
  });

  return {
    totalVehicles: vehicles.length,
    totalMileageMiles,
    totalInvested,
    totalFuelCost,
    totalMaintenanceCost,
    allInCost: totalInvested + totalFuelCost + totalMaintenanceCost,
    averageMpg: mpgPool.length ? mpgPool.reduce((a, b) => a + b, 0) / mpgPool.length : undefined
  };
};

export const compareVehicles = (vehicles: Vehicle[], units: UnitSystem): Array<{
  id: string;
  label: string;
  mpg?: number;
  efficiencyDisplay?: number;
  costPerMile?: number;
  totalInvested: number;
  mileageMiles?: number;
  maintenanceCount: number;
}> =>
  vehicles.map((vehicle) => {
    const metrics = getVehicleAnalytics(vehicle, { preset: 'all' }, units);
    return {
      id: vehicle.id,
      label: `${vehicle.year} ${vehicle.manufacturer} ${vehicle.model}`,
      mpg: metrics.mpg,
      efficiencyDisplay: metrics.efficiencyDisplay,
      costPerMile: metrics.costPerMile,
      totalInvested: metrics.totalCost,
      mileageMiles: vehicle.currentMileageMiles,
      maintenanceCount: vehicle.maintenanceEntries.length
    };
  });

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { CostPieChart } from '../charts/CostPieChart';
import { TelemetryBarChart } from '../charts/TelemetryBarChart';
import { TelemetryLineChart } from '../charts/TelemetryLineChart';
import { CounterStat } from '../components/CounterStat';
import { useGarageStore } from '../hooks/useGarageStore';
import { buildGarageStats } from '../utils/analytics';
import { milesToDisplay, toEfficiencyDisplay, distanceLabel } from '../utils/units';
import { pageVariants } from '../animations/pageVariants';

export const AnalyticsPage = () => {
  const { data } = useGarageStore();
  const stats = buildGarageStats(data.vehicles, data.settings.unitSystem);

  const monthly = useMemo(() => {
    const bucket = new Map<string, number>();
    data.vehicles.forEach((vehicle) => {
      vehicle.fuelEntries.forEach((entry) => {
        const date = new Date(entry.date);
        if (Number.isNaN(date.getTime())) return;
        const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        bucket.set(key, (bucket.get(key) ?? 0) + (entry.fuelCost ?? 0));
      });
      vehicle.maintenanceEntries.forEach((entry) => {
        const date = new Date(entry.date);
        if (Number.isNaN(date.getTime())) return;
        const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        bucket.set(key, (bucket.get(key) ?? 0) + (entry.cost ?? 0));
      });
    });
    return [...bucket.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([month, total]) => ({ month, total }));
  }, [data.vehicles]);

  const mileageCurve = useMemo(
    () => data.vehicles
      .map((vehicle) => ({ name: `${vehicle.manufacturer} ${vehicle.model}`, miles: milesToDisplay(vehicle.currentMileageMiles ?? 0, data.settings.unitSystem) }))
      .sort((a, b) => b.miles - a.miles),
    [data.settings.unitSystem, data.vehicles]
  );

  return (
    <motion.section variants={pageVariants} initial="initial" animate="animate" exit="exit" className="page">
      <header className="page-header">
        <div>
          <p className="eyebrow">GLOBAL METRICS</p>
          <h2>Garage Analytics</h2>
        </div>
      </header>

      <div className="stats-row">
        <CounterStat label="Vehicles" value={stats.totalVehicles} decimals={0} />
        <CounterStat label={`Mileage (${distanceLabel(data.settings.unitSystem)})`} value={milesToDisplay(stats.totalMileageMiles, data.settings.unitSystem)} decimals={0} />
        <CounterStat label="Total Invested" value={stats.allInCost} prefix="$" decimals={0} />
        <CounterStat label="Avg Efficiency" value={stats.averageMpg ? toEfficiencyDisplay(stats.averageMpg, data.settings.unitSystem) : 0} decimals={1} />
      </div>

      <div className="chart-grid">
        <TelemetryBarChart data={monthly} xKey="month" yKey="total" label="Monthly Ownership Cost" />
        <TelemetryLineChart data={mileageCurve} xKey="name" yKey="miles" label="Mileage Accumulation" color="#7fb2ff" />
        <CostPieChart purchase={stats.totalInvested} fuel={stats.totalFuelCost} maintenance={stats.totalMaintenanceCost} />
      </div>
    </motion.section>
  );
};

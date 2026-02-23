import { motion } from 'framer-motion';
import { useGarageStore } from '../hooks/useGarageStore';
import { compareVehicles } from '../utils/analytics';
import { toCurrency, toNumber } from '../utils/format';
import { distanceLabel, efficiencyLabel, milesToDisplay } from '../utils/units';
import { pageVariants } from '../animations/pageVariants';

export const ComparePage = () => {
  const { data } = useGarageStore();
  const rows = compareVehicles(data.vehicles, data.settings.unitSystem);

  return (
    <motion.section variants={pageVariants} initial="initial" animate="animate" exit="exit" className="page">
      <header className="page-header">
        <div>
          <p className="eyebrow">SIDE BY SIDE</p>
          <h2>Compare Garage</h2>
        </div>
      </header>

      {rows.length === 0 ? (
        <div className="panel empty-state"><h3>No vehicles to compare yet.</h3></div>
      ) : (
        <div className="comparison-grid">
          {rows.map((row) => (
            <div className="panel" key={row.id}>
              <h3>{row.label}</h3>
              <div className="telemetry-grid telemetry-grid-wide">
                <div><span>{efficiencyLabel(data.settings.unitSystem)}</span><strong>{toNumber(row.efficiencyDisplay, 1)}</strong></div>
                <div><span>Cost / Mile</span><strong>{toCurrency(row.costPerMile)}</strong></div>
                <div><span>Total Invested</span><strong>{toCurrency(row.totalInvested)}</strong></div>
                <div><span>Mileage</span><strong>{toNumber(row.mileageMiles ? milesToDisplay(row.mileageMiles, data.settings.unitSystem) : undefined, 0)} {distanceLabel(data.settings.unitSystem)}</strong></div>
                <div><span>Maintenance Logs</span><strong>{row.maintenanceCount}</strong></div>
              </div>
            </div>
          ))}
        </div>
      )}
    </motion.section>
  );
};

import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import type { UnitSystem, Vehicle } from '../models/types';
import { getVehicleAnalytics } from '../utils/analytics';
import { toCurrency, toNumber } from '../utils/format';
import { cardHover } from '../animations/pageVariants';
import { distanceLabel, toEfficiencyDisplay, efficiencyLabel } from '../utils/units';

interface GarageCardProps {
  vehicle: Vehicle;
  units: UnitSystem;
}

export const GarageCard = ({ vehicle, units }: GarageCardProps) => {
  const analytics = getVehicleAnalytics(vehicle, { preset: 'all' }, units);
  const mpgDisplay = analytics.mpg ? toEfficiencyDisplay(analytics.mpg, units) : undefined;

  return (
    <motion.div className="garage-card" {...cardHover}>
      <Link to={`/vehicle/${vehicle.id}`}>
        <div className="card-image">
          {vehicle.imageBase64 ? <img src={vehicle.imageBase64} alt={`${vehicle.manufacturer} ${vehicle.model}`} /> : <div className="placeholder">NO IMAGE</div>}
          <span className="status-tag">{vehicle.status}</span>
        </div>
        <div className="card-body">
          <h3>{vehicle.year} {vehicle.manufacturer}</h3>
          <p>{vehicle.model}</p>
          <div className="telemetry-grid">
            <span>{toNumber(vehicle.currentMileageMiles ? (units === 'metric' ? vehicle.currentMileageMiles * 1.609344 : vehicle.currentMileageMiles) : undefined)} {distanceLabel(units)}</span>
            <span>{toCurrency(vehicle.purchasePrice)}</span>
          </div>
        </div>
        <div className="card-overlay">
          <div><small>{efficiencyLabel(units)}</small><strong>{toNumber(mpgDisplay, 1)}</strong></div>
          <div><small>Total Cost</small><strong>{toCurrency(analytics.totalCost)}</strong></div>
          <div><small>Miles Driven</small><strong>{toNumber(analytics.milesDriven, 0)} {distanceLabel(units)}</strong></div>
        </div>
      </Link>
    </motion.div>
  );
};

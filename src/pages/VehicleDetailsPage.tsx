import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Trash2 } from 'lucide-react';
import { CostPieChart } from '../charts/CostPieChart';
import { TelemetryBarChart } from '../charts/TelemetryBarChart';
import { TelemetryLineChart } from '../charts/TelemetryLineChart';
import { ConfirmModal } from '../components/ConfirmModal';
import { CounterStat } from '../components/CounterStat';
import { FilterChips } from '../components/FilterChips';
import { FuelForm } from '../components/FuelForm';
import { MaintenanceForm } from '../components/MaintenanceForm';
import { useGarageStore } from '../hooks/useGarageStore';
import type { TimeFilter } from '../models/types';
import { getVehicleAnalytics } from '../utils/analytics';
import { toCompactDate, toCurrency, toNumber } from '../utils/format';
import { distanceLabel, efficiencyLabel, milesToDisplay } from '../utils/units';
import { pageVariants } from '../animations/pageVariants';

export const VehicleDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, addFuelEntry, addMaintenanceEntry, deleteFuelEntry, deleteMaintenanceEntry, deleteVehicle } = useGarageStore();
  const [filter, setFilter] = useState<TimeFilter>({ preset: '90d' });
  const [deleteModal, setDeleteModal] = useState<null | { type: 'fuel' | 'maintenance' | 'vehicle'; id?: string }>(null);

  const vehicle = data.vehicles.find((entry) => entry.id === id);
  const analytics = useMemo(() => vehicle ? getVehicleAnalytics(vehicle, filter, data.settings.unitSystem) : null, [vehicle, filter, data.settings.unitSystem]);

  if (!vehicle || !analytics) {
    return (
      <section className="page">
        <div className="panel empty-state">
          <h3>Vehicle not found</h3>
          <Link to="/" className="btn">Back to Garage</Link>
        </div>
      </section>
    );
  }

  const mileageDisplay = vehicle.currentMileageMiles ? milesToDisplay(vehicle.currentMileageMiles, data.settings.unitSystem) : 0;

  return (
    <motion.section variants={pageVariants} initial="initial" animate="animate" exit="exit" className="page">
      <header className="page-header">
        <div>
          <Link to="/" className="eyebrow inline-link"><ArrowLeft size={14} /> Back to Garage</Link>
          <h2>{vehicle.year} {vehicle.manufacturer} {vehicle.model}</h2>
        </div>
        <button className="btn btn-danger" onClick={() => setDeleteModal({ type: 'vehicle' })}><Trash2 size={15} /> Delete Vehicle</button>
      </header>

      <div className="detail-hero panel">
        <div>
          {vehicle.imageBase64 ? <img src={vehicle.imageBase64} alt={`${vehicle.manufacturer} ${vehicle.model}`} /> : <div className="placeholder">NO IMAGE</div>}
        </div>
        <div className="telemetry-grid telemetry-grid-wide">
          <div><span>Status</span><strong>{vehicle.status}</strong></div>
          <div><span>VIN</span><strong>{vehicle.vin ?? '--'}</strong></div>
          <div><span>Color</span><strong>{vehicle.color ?? '--'}</strong></div>
          <div><span>Transmission</span><strong>{vehicle.transmission ?? '--'}</strong></div>
          <div><span>Engine</span><strong>{vehicle.engineType ?? '--'}</strong></div>
          <div><span>Purchase Date</span><strong>{toCompactDate(vehicle.purchaseDate)}</strong></div>
          <div><span>Mileage</span><strong>{toNumber(mileageDisplay, 0)} {distanceLabel(data.settings.unitSystem)}</strong></div>
          <div><span>Purchase Price</span><strong>{toCurrency(vehicle.purchasePrice)}</strong></div>
        </div>
      </div>

      <FilterChips value={filter} onChange={setFilter} />

      <div className="stats-row">
        <CounterStat label={efficiencyLabel(data.settings.unitSystem)} value={analytics.efficiencyDisplay ?? 0} decimals={1} />
        <CounterStat label="Fuel Cost" value={analytics.totalFuelCost} prefix="$" decimals={0} />
        <CounterStat label="Maint. Cost" value={analytics.totalMaintenanceCost} prefix="$" decimals={0} />
        <CounterStat label="Cost / Mile" value={analytics.costPerMile ?? 0} prefix="$" decimals={2} />
        <CounterStat label="Longest Tank" value={milesToDisplay(analytics.longestRangeTank ?? 0, data.settings.unitSystem)} suffix={` ${distanceLabel(data.settings.unitSystem)}`} decimals={0} />
      </div>

      <div className="chart-grid">
        <TelemetryLineChart data={analytics.fuelTrend} xKey="date" yKey="cost" label="Fuel Cost Over Time" />
        <TelemetryLineChart data={analytics.fuelTrend} xKey="date" yKey="mpg" label={`${efficiencyLabel(data.settings.unitSystem)} Trend`} color="#ff9a7e" />
        <TelemetryBarChart data={analytics.monthlyOwnershipCost} xKey="month" yKey="total" label="Monthly Ownership Cost" />
        <CostPieChart purchase={vehicle.purchasePrice ?? 0} fuel={analytics.totalFuelCost} maintenance={analytics.totalMaintenanceCost} />
      </div>

      <div className="form-two-col">
        <FuelForm units={data.settings.unitSystem} onSubmit={(payload) => addFuelEntry(vehicle.id, payload)} />
        <MaintenanceForm units={data.settings.unitSystem} onSubmit={(payload) => addMaintenanceEntry(vehicle.id, payload)} />
      </div>

      <div className="table-grid">
        <div className="panel">
          <h4>Fuel Logs</h4>
          <table>
            <thead><tr><th>Date</th><th>Odometer</th><th>Fuel</th><th>Cost</th><th></th></tr></thead>
            <tbody>
              {vehicle.fuelEntries.map((entry) => (
                <tr key={entry.id}>
                  <td>{toCompactDate(entry.date)}</td>
                  <td>{toNumber(entry.odometerMiles ? milesToDisplay(entry.odometerMiles, data.settings.unitSystem) : undefined, 0)}</td>
                  <td>{toNumber(entry.fuelGallons ? (data.settings.unitSystem === 'metric' ? entry.fuelGallons * 3.785411784 : entry.fuelGallons) : undefined, 2)}</td>
                  <td>{toCurrency(entry.fuelCost)}</td>
                  <td><button className="icon-btn" onClick={() => setDeleteModal({ type: 'fuel', id: entry.id })}><Trash2 size={14} /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="panel">
          <h4>Maintenance Logs</h4>
          <table>
            <thead><tr><th>Date</th><th>Type</th><th>Mileage</th><th>Cost</th><th></th></tr></thead>
            <tbody>
              {vehicle.maintenanceEntries.map((entry) => (
                <tr key={entry.id}>
                  <td>{toCompactDate(entry.date)}</td>
                  <td>{entry.serviceType}</td>
                  <td>{toNumber(entry.mileageMiles ? milesToDisplay(entry.mileageMiles, data.settings.unitSystem) : undefined, 0)}</td>
                  <td>{toCurrency(entry.cost)}</td>
                  <td><button className="icon-btn" onClick={() => setDeleteModal({ type: 'maintenance', id: entry.id })}><Trash2 size={14} /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmModal
        open={deleteModal !== null}
        title="Confirm Delete"
        message="This action cannot be undone."
        onCancel={() => setDeleteModal(null)}
        onConfirm={() => {
          if (!deleteModal) return;
          if (deleteModal.type === 'fuel' && deleteModal.id) deleteFuelEntry(vehicle.id, deleteModal.id);
          if (deleteModal.type === 'maintenance' && deleteModal.id) deleteMaintenanceEntry(vehicle.id, deleteModal.id);
          if (deleteModal.type === 'vehicle') {
            deleteVehicle(vehicle.id);
            navigate('/');
          }
          setDeleteModal(null);
        }}
      />
    </motion.section>
  );
};

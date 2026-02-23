import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search } from 'lucide-react';
import { GarageCard } from '../components/GarageCard';
import { VehicleFormModal } from '../components/VehicleFormModal';
import { useGarageStore } from '../hooks/useGarageStore';
import type { Vehicle } from '../models/types';
import { pageVariants } from '../animations/pageVariants';

const sorters: Record<string, (a: Vehicle, b: Vehicle) => number> = {
  expensive: (a, b) => (b.purchasePrice ?? 0) - (a.purchasePrice ?? 0),
  driven: (a, b) => (b.currentMileageMiles ?? 0) - (a.currentMileageMiles ?? 0),
  year: (a, b) => b.year - a.year,
  alpha: (a, b) => `${a.manufacturer} ${a.model}`.localeCompare(`${b.manufacturer} ${b.model}`)
};

export const GaragePage = () => {
  const { data, addVehicle } = useGarageStore();
  const [openCreate, setOpenCreate] = useState(false);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<'all' | Vehicle['status']>('all');
  const [sortBy, setSortBy] = useState<'expensive' | 'driven' | 'year' | 'alpha'>('year');

  const vehicles = useMemo(() => {
    const lower = query.toLowerCase();
    return data.vehicles
      .filter((vehicle) => (status === 'all' ? true : vehicle.status === status))
      .filter((vehicle) => `${vehicle.manufacturer} ${vehicle.model} ${vehicle.vin ?? ''}`.toLowerCase().includes(lower))
      .sort(sorters[sortBy]);
  }, [data.vehicles, query, sortBy, status]);

  return (
    <motion.section variants={pageVariants} initial="initial" animate="animate" exit="exit" className="page">
      <header className="page-header">
        <div>
          <p className="eyebrow">DIGITAL SHOWROOM</p>
          <h2>My Garage</h2>
        </div>
        <button className="btn" onClick={() => setOpenCreate(true)}><Plus size={16} /> Add Vehicle</button>
      </header>

      <div className="toolbar panel">
        <label className="searchbox"><Search size={16} /><input placeholder="Search vehicle or VIN" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
        <select value={status} onChange={(event) => setStatus(event.target.value as 'all' | Vehicle['status'])}>
          <option value="all">All status</option>
          <option value="Owned">Owned</option>
          <option value="Daily Driver">Daily Driver</option>
          <option value="Track Car">Track Car</option>
          <option value="Project">Project</option>
          <option value="Sold">Sold</option>
        </select>
        <select value={sortBy} onChange={(event) => setSortBy(event.target.value as 'expensive' | 'driven' | 'year' | 'alpha')}>
          <option value="year">Newest year</option>
          <option value="expensive">Most expensive</option>
          <option value="driven">Most driven</option>
          <option value="alpha">Alphabetical</option>
        </select>
      </div>

      {vehicles.length === 0 ? (
        <div className="panel empty-state">
          <h3>Your garage is empty.</h3>
          <p>Add your first machine.</p>
        </div>
      ) : (
        <div className="garage-grid">
          {vehicles.map((vehicle) => <GarageCard key={vehicle.id} vehicle={vehicle} units={data.settings.unitSystem} />)}
        </div>
      )}

      <VehicleFormModal open={openCreate} onClose={() => setOpenCreate(false)} onCreate={addVehicle} />
    </motion.section>
  );
};

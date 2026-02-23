import { useState } from 'react';
import type { UnitSystem } from '../models/types';
import { displayToMiles, distanceLabel } from '../utils/units';

interface MaintenanceFormProps {
  units: UnitSystem;
  onSubmit: (payload: { date: string; serviceType: string; cost?: number; mileageMiles?: number; notes?: string }) => void;
}

export const MaintenanceForm = ({ units, onSubmit }: MaintenanceFormProps) => {
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [serviceType, setServiceType] = useState('Oil Change');
  const [cost, setCost] = useState('');
  const [mileage, setMileage] = useState('');
  const [notes, setNotes] = useState('');

  const submit = () => {
    if (!serviceType.trim()) return;
    onSubmit({
      date,
      serviceType,
      cost: cost ? Number(cost) : undefined,
      mileageMiles: mileage ? displayToMiles(Number(mileage), units) : undefined,
      notes: notes || undefined
    });
    setCost('');
    setMileage('');
    setNotes('');
  };

  return (
    <div className="panel">
      <h4>Log Maintenance</h4>
      <div className="form-grid">
        <label>Date<input type="date" value={date} onChange={(event) => setDate(event.target.value)} /></label>
        <label>Service Type<input value={serviceType} onChange={(event) => setServiceType(event.target.value)} /></label>
        <label>Cost ($)<input type="number" step="0.01" value={cost} onChange={(event) => setCost(event.target.value)} /></label>
        <label>Mileage ({distanceLabel(units)})<input type="number" value={mileage} onChange={(event) => setMileage(event.target.value)} /></label>
      </div>
      <label>Notes<textarea rows={2} value={notes} onChange={(event) => setNotes(event.target.value)} /></label>
      <button className="btn" onClick={submit}>Add Service Entry</button>
    </div>
  );
};

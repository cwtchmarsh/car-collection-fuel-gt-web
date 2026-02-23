import { useState } from 'react';
import type { UnitSystem } from '../models/types';
import { displayToGallons, displayToMiles, distanceLabel, fuelLabel } from '../utils/units';

interface FuelFormProps {
  units: UnitSystem;
  onSubmit: (payload: { date: string; odometerMiles?: number; fuelGallons?: number; fuelCost?: number; station?: string }) => void;
}

export const FuelForm = ({ units, onSubmit }: FuelFormProps) => {
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [odometer, setOdometer] = useState('');
  const [amount, setAmount] = useState('');
  const [cost, setCost] = useState('');
  const [station, setStation] = useState('');

  const submit = () => {
    onSubmit({
      date,
      odometerMiles: odometer ? displayToMiles(Number(odometer), units) : undefined,
      fuelGallons: amount ? displayToGallons(Number(amount), units) : undefined,
      fuelCost: cost ? Number(cost) : undefined,
      station: station || undefined
    });
    setAmount('');
    setCost('');
    setStation('');
  };

  return (
    <div className="panel">
      <h4>Log Fuel</h4>
      <div className="form-grid">
        <label>Date<input type="date" value={date} onChange={(event) => setDate(event.target.value)} /></label>
        <label>Odometer ({distanceLabel(units)})<input type="number" value={odometer} onChange={(event) => setOdometer(event.target.value)} /></label>
        <label>Fuel ({fuelLabel(units)})<input type="number" step="0.01" value={amount} onChange={(event) => setAmount(event.target.value)} /></label>
        <label>Cost ($)<input type="number" step="0.01" value={cost} onChange={(event) => setCost(event.target.value)} /></label>
        <label>Station<input value={station} onChange={(event) => setStation(event.target.value)} /></label>
      </div>
      <button className="btn" onClick={submit}>Add Fuel Entry</button>
    </div>
  );
};

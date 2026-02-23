import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { VehicleStatus } from '../models/types';

interface VehicleFormModalProps {
  open: boolean;
  onClose: () => void;
  onCreate: (payload: {
    imageBase64?: string;
    manufacturer: string;
    model: string;
    year: number;
    currentMileageMiles?: number;
    purchasePrice?: number;
    status: VehicleStatus;
    vin?: string;
    color?: string;
    transmission?: string;
    engineType?: string;
    purchaseDate?: string;
    notes?: string;
    soldPrice?: number;
    soldDate?: string;
  }) => void;
}

const statuses: VehicleStatus[] = ['Owned', 'Daily Driver', 'Track Car', 'Project', 'Sold'];

export const VehicleFormModal = ({ open, onClose, onCreate }: VehicleFormModalProps) => {
  const [imageBase64, setImageBase64] = useState<string | undefined>();
  const [manufacturer, setManufacturer] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState(new Date().getFullYear());
  const [mileage, setMileage] = useState('');
  const [purchasePrice, setPurchasePrice] = useState('');
  const [status, setStatus] = useState<VehicleStatus>('Owned');
  const [vin, setVin] = useState('');
  const [color, setColor] = useState('');
  const [transmission, setTransmission] = useState('');
  const [engineType, setEngineType] = useState('');
  const [purchaseDate, setPurchaseDate] = useState('');
  const [notes, setNotes] = useState('');
  const [soldPrice, setSoldPrice] = useState('');
  const [soldDate, setSoldDate] = useState('');

  const handleImage = (file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setImageBase64(typeof reader.result === 'string' ? reader.result : undefined);
    reader.readAsDataURL(file);
  };

  const submit = () => {
    if (!manufacturer.trim() || !model.trim()) return;
    onCreate({
      imageBase64,
      manufacturer: manufacturer.trim(),
      model: model.trim(),
      year,
      currentMileageMiles: mileage ? Number(mileage) : undefined,
      purchasePrice: purchasePrice ? Number(purchasePrice) : undefined,
      status,
      vin: vin || undefined,
      color: color || undefined,
      transmission: transmission || undefined,
      engineType: engineType || undefined,
      purchaseDate: purchaseDate || undefined,
      notes: notes || undefined,
      soldPrice: soldPrice ? Number(soldPrice) : undefined,
      soldDate: soldDate || undefined
    });
    onClose();
    setManufacturer('');
    setModel('');
    setMileage('');
    setPurchasePrice('');
    setVin('');
    setColor('');
    setTransmission('');
    setEngineType('');
    setPurchaseDate('');
    setNotes('');
    setSoldPrice('');
    setSoldDate('');
    setImageBase64(undefined);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div className="modal modal-wide" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}>
            <h3>Add Vehicle</h3>
            <div className="form-grid">
              <label>Image<input type="file" accept="image/*" onChange={(event) => handleImage(event.target.files?.[0])} /></label>
              <label>Manufacturer<input value={manufacturer} onChange={(event) => setManufacturer(event.target.value)} /></label>
              <label>Model<input value={model} onChange={(event) => setModel(event.target.value)} /></label>
              <label>Year<input type="number" value={year} onChange={(event) => setYear(Number(event.target.value))} /></label>
              <label>Mileage<input type="number" value={mileage} onChange={(event) => setMileage(event.target.value)} /></label>
              <label>Purchase Price<input type="number" step="0.01" value={purchasePrice} onChange={(event) => setPurchasePrice(event.target.value)} /></label>
              <label>Status
                <select value={status} onChange={(event) => setStatus(event.target.value as VehicleStatus)}>
                  {statuses.map((option) => <option key={option} value={option}>{option}</option>)}
                </select>
              </label>
              <label>VIN<input value={vin} onChange={(event) => setVin(event.target.value)} /></label>
              <label>Color<input value={color} onChange={(event) => setColor(event.target.value)} /></label>
              <label>Transmission<input value={transmission} onChange={(event) => setTransmission(event.target.value)} /></label>
              <label>Engine<input value={engineType} onChange={(event) => setEngineType(event.target.value)} /></label>
              <label>Purchase Date<input type="date" value={purchaseDate} onChange={(event) => setPurchaseDate(event.target.value)} /></label>
              <label>Sold Price<input type="number" step="0.01" value={soldPrice} onChange={(event) => setSoldPrice(event.target.value)} /></label>
              <label>Sold Date<input type="date" value={soldDate} onChange={(event) => setSoldDate(event.target.value)} /></label>
            </div>
            <label>Notes<textarea rows={3} value={notes} onChange={(event) => setNotes(event.target.value)} /></label>
            <div className="row-end">
              <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
              <button className="btn" onClick={submit}>Save Vehicle</button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

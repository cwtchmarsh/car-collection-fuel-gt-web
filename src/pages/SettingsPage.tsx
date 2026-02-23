import { useState } from 'react';
import { motion } from 'framer-motion';
import { useGarageStore } from '../hooks/useGarageStore';
import { createId } from '../utils/id';
import { exportGarageJson } from '../utils/storage';
import { pageVariants } from '../animations/pageVariants';

export const SettingsPage = () => {
  const { data, updateSettings, importData } = useGarageStore();
  const [presetName, setPresetName] = useState('');
  const [presetValue, setPresetValue] = useState('');

  const downloadBackup = () => {
    const blob = new Blob([exportGarageJson(data)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `garage-backup-${new Date().toISOString().slice(0, 10)}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const uploadBackup = (file?: File) => {
    if (!file) return;
    file.text().then((text) => {
      importData(text);
    });
  };

  return (
    <motion.section variants={pageVariants} initial="initial" animate="animate" exit="exit" className="page">
      <header className="page-header">
        <div>
          <p className="eyebrow">PREFERENCES</p>
          <h2>Settings</h2>
        </div>
      </header>

      <div className="settings-grid">
        <div className="panel">
          <h3>Units</h3>
          <div className="row-wrap">
            <button className={`btn ${data.settings.unitSystem === 'imperial' ? '' : 'btn-ghost'}`} onClick={() => updateSettings({ unitSystem: 'imperial' })}>Miles / Gallons</button>
            <button className={`btn ${data.settings.unitSystem === 'metric' ? '' : 'btn-ghost'}`} onClick={() => updateSettings({ unitSystem: 'metric' })}>Kilometers / Liters</button>
          </div>
          <div className="row-wrap">
            <button className={`btn ${data.settings.speedUnit === 'mph' ? '' : 'btn-ghost'}`} onClick={() => updateSettings({ speedUnit: 'mph' })}>MPH</button>
            <button className={`btn ${data.settings.speedUnit === 'kph' ? '' : 'btn-ghost'}`} onClick={() => updateSettings({ speedUnit: 'kph' })}>KPH</button>
          </div>
        </div>

        <div className="panel">
          <h3>Theme</h3>
          <div className="row-wrap">
            <button className={`btn ${data.settings.theme === 'dark' ? '' : 'btn-ghost'}`} onClick={() => updateSettings({ theme: 'dark' })}>Dark Garage</button>
            <button className={`btn ${data.settings.theme === 'light' ? '' : 'btn-ghost'}`} onClick={() => updateSettings({ theme: 'light' })}>Light Studio</button>
          </div>
        </div>

        <div className="panel">
          <h3>Fuel Price Presets</h3>
          <div className="form-grid">
            <label>Name<input value={presetName} onChange={(event) => setPresetName(event.target.value)} /></label>
            <label>$/gal<input type="number" step="0.01" value={presetValue} onChange={(event) => setPresetValue(event.target.value)} /></label>
          </div>
          <button
            className="btn"
            onClick={() => {
              if (!presetName || !presetValue) return;
              updateSettings({
                fuelPricePresets: [...data.settings.fuelPricePresets, { id: createId(), name: presetName, pricePerGallon: Number(presetValue) }]
              });
              setPresetName('');
              setPresetValue('');
            }}
          >
            Add Preset
          </button>
          <ul className="list-clean">
            {data.settings.fuelPricePresets.map((preset) => <li key={preset.id}>{preset.name}: ${preset.pricePerGallon.toFixed(2)}</li>)}
          </ul>
        </div>

        <div className="panel">
          <h3>Data Backup</h3>
          <div className="row-wrap">
            <button className="btn" onClick={downloadBackup}>Export JSON</button>
            <label className="btn btn-ghost">Import JSON<input hidden type="file" accept="application/json" onChange={(event) => uploadBackup(event.target.files?.[0])} /></label>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

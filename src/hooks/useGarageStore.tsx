import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { FuelEntry, GarageData, GarageSettings, MaintenanceEntry, Vehicle } from '../models/types';
import { createId } from '../utils/id';
import { defaultGarageData, importGarageJson, loadGarageData, saveGarageData } from '../utils/storage';

interface GarageStore {
  data: GarageData;
  addVehicle: (payload: Omit<Vehicle, 'id' | 'fuelEntries' | 'maintenanceEntries' | 'createdAt' | 'updatedAt'>) => void;
  updateVehicle: (vehicleId: string, patch: Partial<Vehicle>) => void;
  deleteVehicle: (vehicleId: string) => void;
  addFuelEntry: (vehicleId: string, payload: Omit<FuelEntry, 'id'>) => void;
  deleteFuelEntry: (vehicleId: string, entryId: string) => void;
  addMaintenanceEntry: (vehicleId: string, payload: Omit<MaintenanceEntry, 'id'>) => void;
  deleteMaintenanceEntry: (vehicleId: string, entryId: string) => void;
  updateSettings: (patch: Partial<GarageSettings>) => void;
  importData: (raw: string) => boolean;
  resetData: () => void;
}

const GarageContext = createContext<GarageStore | null>(null);

const updateVehicleRecord = (
  vehicles: Vehicle[],
  vehicleId: string,
  updater: (vehicle: Vehicle) => Vehicle
): Vehicle[] =>
  vehicles.map((vehicle) => (vehicle.id === vehicleId ? updater(vehicle) : vehicle));

export const GarageProvider = ({ children }: { children: React.ReactNode }) => {
  const [data, setData] = useState<GarageData>(() => loadGarageData());

  useEffect(() => {
    saveGarageData(data);
    document.documentElement.dataset.theme = data.settings.theme;
  }, [data]);

  const store = useMemo<GarageStore>(() => ({
    data,
    addVehicle: (payload) =>
      setData((current) => ({
        ...current,
        vehicles: [
          {
            ...payload,
            id: createId(),
            fuelEntries: [],
            maintenanceEntries: [],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          },
          ...current.vehicles
        ]
      })),
    updateVehicle: (vehicleId, patch) =>
      setData((current) => ({
        ...current,
        vehicles: updateVehicleRecord(current.vehicles, vehicleId, (vehicle) => ({
          ...vehicle,
          ...patch,
          id: vehicle.id,
          updatedAt: new Date().toISOString()
        }))
      })),
    deleteVehicle: (vehicleId) =>
      setData((current) => ({ ...current, vehicles: current.vehicles.filter((vehicle) => vehicle.id !== vehicleId) })),
    addFuelEntry: (vehicleId, payload) =>
      setData((current) => ({
        ...current,
        vehicles: updateVehicleRecord(current.vehicles, vehicleId, (vehicle) => ({
          ...vehicle,
          fuelEntries: [{ ...payload, id: createId() }, ...vehicle.fuelEntries],
          updatedAt: new Date().toISOString()
        }))
      })),
    deleteFuelEntry: (vehicleId, entryId) =>
      setData((current) => ({
        ...current,
        vehicles: updateVehicleRecord(current.vehicles, vehicleId, (vehicle) => ({
          ...vehicle,
          fuelEntries: vehicle.fuelEntries.filter((entry) => entry.id !== entryId),
          updatedAt: new Date().toISOString()
        }))
      })),
    addMaintenanceEntry: (vehicleId, payload) =>
      setData((current) => ({
        ...current,
        vehicles: updateVehicleRecord(current.vehicles, vehicleId, (vehicle) => ({
          ...vehicle,
          maintenanceEntries: [{ ...payload, id: createId() }, ...vehicle.maintenanceEntries],
          updatedAt: new Date().toISOString()
        }))
      })),
    deleteMaintenanceEntry: (vehicleId, entryId) =>
      setData((current) => ({
        ...current,
        vehicles: updateVehicleRecord(current.vehicles, vehicleId, (vehicle) => ({
          ...vehicle,
          maintenanceEntries: vehicle.maintenanceEntries.filter((entry) => entry.id !== entryId),
          updatedAt: new Date().toISOString()
        }))
      })),
    updateSettings: (patch) => setData((current) => ({ ...current, settings: { ...current.settings, ...patch } })),
    importData: (raw) => {
      const imported = importGarageJson(raw);
      if (!imported) return false;
      setData(imported);
      return true;
    },
    resetData: () => setData(defaultGarageData)
  }), [data]);

  return <GarageContext.Provider value={store}>{children}</GarageContext.Provider>;
};

export const useGarageStore = (): GarageStore => {
  const context = useContext(GarageContext);
  if (!context) throw new Error('useGarageStore must be used within GarageProvider');
  return context;
};

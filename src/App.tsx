import { AnimatePresence } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { ComparePage } from './pages/ComparePage';
import { GaragePage } from './pages/GaragePage';
import { SettingsPage } from './pages/SettingsPage';
import { VehicleDetailsPage } from './pages/VehicleDetailsPage';

export default function App() {
  const location = useLocation();

  return (
    <div className="app-shell">
      <Sidebar />
      <main>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<GaragePage />} />
            <Route path="/vehicle/:id" element={<VehicleDetailsPage />} />
            <Route path="/compare" element={<ComparePage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </AnimatePresence>
      </main>
    </div>
  );
}

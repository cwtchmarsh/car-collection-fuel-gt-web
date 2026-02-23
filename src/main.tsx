import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { registerSW } from 'virtual:pwa-register';
import App from './App';
import { GarageProvider } from './hooks/useGarageStore';
import './styles.css';

registerSW({ immediate: true });

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <GarageProvider>
      <BrowserRouter basename="/car-collection-fuel-gt-web">
        <App />
      </BrowserRouter>
    </GarageProvider>
  </React.StrictMode>
);

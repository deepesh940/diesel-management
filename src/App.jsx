import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import AssetListing from './pages/AssetListing';
import AssetAdd from './pages/AssetAdd';
import OperationalLogListing from './pages/OperationalLogListing';
import DieselLogListing from './pages/DieselLogListing';
import FuelTransferListing from './pages/FuelTransferListing';
import { LogProvider } from './context/LogContext';

function App() {
  return (
    <LogProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="assets" element={<AssetListing />} />
            <Route path="assets/add" element={<AssetAdd />} />
            <Route path="operational-logs" element={<OperationalLogListing />} />
            <Route path="diesel-logs" element={<DieselLogListing />} />
            <Route path="fuel-transfers" element={<FuelTransferListing />} />
          </Route>
        </Routes>
      </Router>
    </LogProvider>
  );
}

export default App;

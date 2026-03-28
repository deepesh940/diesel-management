import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';
import Drawer from './Drawer';
import DieselLogForm from './DieselLogForm';
import OperationalLogForm from './OperationalLogForm';

export default function Layout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isDieselOpen, setIsDieselOpen] = useState(false);
  const [isOperationalOpen, setIsOperationalOpen] = useState(false);
  const [isFuelTransferOpen, setIsFuelTransferOpen] = useState(false);

  // Import for the new form
  const FuelTransferForm = React.lazy(() => import('./FuelTransferForm'));
  
  return (
    <div className="min-h-screen bg-brand-gray flex flex-col font-sans">
      <Header toggleSidebar={() => setIsSidebarOpen(prev => !prev)} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar 
          isOpen={isSidebarOpen}
          onOpenDiesel={() => setIsDieselOpen(true)} 
          onOpenOperational={() => setIsOperationalOpen(true)} 
          onOpenFuelTransfer={() => setIsFuelTransferOpen(true)} 
        />
        <main className="flex-1 overflow-y-auto w-full relative">
          <Outlet context={{ setIsDieselOpen, setIsOperationalOpen, setIsFuelTransferOpen }} />
          
          <footer className="py-4 text-center text-xs text-gray-500 bg-white border-t border-gray-200 mt-auto w-full">
            Copyright 2026 © ROCKEYE. All Rights Reserved
          </footer>
        </main>
      </div>

      <Drawer isOpen={isDieselOpen} onClose={() => setIsDieselOpen(false)} title="Add Diesel Log">
        <DieselLogForm onClose={() => setIsDieselOpen(false)} />
      </Drawer>

      <Drawer isOpen={isOperationalOpen} onClose={() => setIsOperationalOpen(false)} title="Add Operational Log">
        <OperationalLogForm onClose={() => setIsOperationalOpen(false)} />
      </Drawer>

      <Drawer isOpen={isFuelTransferOpen} onClose={() => setIsFuelTransferOpen(false)} title="Fuel Transfer">
        <React.Suspense fallback={<div className="p-10 text-center">Loading form...</div>}>
          <FuelTransferForm onClose={() => setIsFuelTransferOpen(false)} />
        </React.Suspense>
      </Drawer>
    </div>
  );
}

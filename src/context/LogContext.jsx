import React, { createContext, useContext, useState } from 'react';

const LogContext = createContext();

export const useLogContext = () => useContext(LogContext);

export const LogProvider = ({ children }) => {
  const [operationalLogs, setOperationalLogs] = useState([
    { 
      id: 1, 
      machineId: 'Vibratory Roller VR-09', 
      operator: 'Alexander', 
      project: 'Road Works', 
      hours: '8.5', 
      status: 'COMPLETED', 
      location: 'Victoria Island', 
      date: '03/07/2024',
      checkInTime: '08:00',
      checkOutTime: '16:30',
      odometerStart: '12400',
      odometerEnd: '12418',
      checkoutReason: 'shift over',
      workType: 'Standard',
      tripsCompleted: '12',
      productivity: '450',
      quantityUnit: 'm³',
      distanceCovered: '18',
      remarks: 'Smooth operation throughout the shift.'
    },
    { id: 2, machineId: 'Transit Mixer TM-12', operator: 'John Doe', project: 'Bridge Repair', hours: 'Pnd.', status: 'ACTIVE', location: 'Victoria Island', date: '03/07/2024', checkInTime: '13:20', odometerStart: '22400', tripsCompleted: '8', productivity: '120', quantityUnit: 'm³' },
    { id: 3, machineId: 'Concrete Mixer CM-75', operator: 'Mike Smith', project: 'Highway Expansion', hours: '4.5', status: 'COMPLETED', location: 'Victoria Island', date: '03/07/2024', checkInTime: '08:00', checkOutTime: '12:30', odometerStart: '5600', odometerEnd: '5610', checkoutReason: 'breakdown' },
    { id: 4, machineId: 'Tower Crane TC-501', operator: 'Alex Johnson', project: 'Road Works', hours: 'Pnd.', status: 'ACTIVE', location: 'Victoria Island', date: '03/07/2024', checkInTime: '12:31', odometerStart: '8900' },
    { id: 5, machineId: 'Hydraulic Excavator EX-210', operator: 'Chris Evans', project: 'Site Prep', hours: 'Pnd.', status: 'ACTIVE', location: 'Victoria Island', date: '03/07/2024', checkInTime: '10:15', odometerStart: '4500' },
    { id: 6, machineId: 'Roller Bomag BW211', operator: 'Tom Holland', project: 'Road Works', hours: 'Pnd.', status: 'ACTIVE', location: 'Victoria Island', date: '03/07/2024', checkInTime: '09:45', odometerStart: '3100' },
    { id: 7, machineId: 'Bulldozer CAT D6R', operator: 'Mark Ruffalo', project: 'Excavation', hours: 'Pnd.', status: 'ACTIVE', location: 'Victoria Island', date: '03/07/2024', checkInTime: '08:30', odometerStart: '6700' },
    { id: 8, machineId: 'Dumper Komatsu HD785-7', operator: 'Robert Downey', project: 'Material Transport', hours: 'Pnd.', status: 'ACTIVE', location: 'Victoria Island', date: '03/07/2024', checkInTime: '07:15', odometerStart: '1250' }
  ]);
  
  const [dieselLogs, setDieselLogs] = useState([
    { 
      id: 1, 
      machineId: 'Vibratory Roller VR-09', 
      source: 'Internal Tank', 
      qty: '150', 
      cost: '400', 
      status: 'ACTIVE', 
      location: 'Victoria Island', 
      date: '03/07/2024 01:32 PM', 
      rate: '2.66',
      odometer: '15800',
      hourMeter: '4500',
      checkInHours: '4491.5',
      checkOutHours: '4500.0',
      project: 'Road Works',
      zone: 'Zone A',
      receipt: 'REF-DX-9901'
    },
    { id: 2, machineId: 'Transit Mixer TM-12', source: 'Vendor', qty: '200', cost: '550', status: 'ACTIVE', location: 'Victoria Island', date: '03/07/2024 01:20 PM', rate: '2.75', odometer: '22400', hourMeter: '3100' },
    { id: 3, machineId: 'Concrete Mixer CM-75', source: 'External Purchase', qty: '120', cost: '310', status: 'IDLE', location: 'Victoria Island', date: '03/07/2024 12:35 PM', rate: '2.58', hourMeter: '1250' },
    { id: 4, machineId: 'Tower Crane TC-501', source: 'Internal Tank', qty: '300', cost: '800', status: 'ACTIVE', location: 'Victoria Island', date: '03/07/2024 12:31 PM', rate: '2.66', hourMeter: '8900' },
    { id: 5, machineId: 'Hydraulic Excavator EX-210', source: 'Vendor', qty: '250', cost: '650', status: 'ACTIVE', location: 'Victoria Island', date: '03/07/2024 10:15 AM', rate: '2.60', hourMeter: '5600' },
    { id: 6, machineId: 'Roller Bomag BW211', source: 'Internal Tank', qty: '100', cost: '280', status: 'ACTIVE', location: 'Victoria Island', date: '03/07/2024 09:45 AM', rate: '2.80', hourMeter: '2200' },
    { id: 7, machineId: 'Bulldozer CAT D6R', source: 'Vendor', qty: '320', cost: '850', status: 'ACTIVE', location: 'Victoria Island', date: '03/07/2024 08:30 AM', rate: '2.65', hourMeter: '4100' },
    { id: 8, machineId: 'Dumper Komatsu HD785-7', source: 'Internal Tank', qty: '400', cost: '1050', status: 'ACTIVE', location: 'Victoria Island', date: '03/07/2024 07:15 AM', rate: '2.62', hourMeter: '6700' },
    { id: 9, machineId: 'Excavator CAT 320 GC', source: 'External Purchase', qty: '180', cost: '480', status: 'ACTIVE', location: 'Victoria Island', date: '03/07/2024 06:00 AM', rate: '2.66', hourMeter: '1800' }
  ]);

  const [fuelTransfers, setFuelTransfers] = useState([
    { id: 1, transferType: 'External Purchase', date: '2026-03-27', time: '10:00', referenceNumber: 'REF-8821', vendor: 'Petronas', destinationDepot: 'Main Depo', fuelQuantity: '5000', fuelRate: '2.5', totalCost: '12500.00', status: 'COMPLETED', siteLocation: 'Main Depo' },
    { id: 2, transferType: 'Depot to Depot Transfer', date: '2026-03-28', time: '09:30', referenceNumber: 'REF-9912', sourceDepot: 'Main Depo', destinationDepot: 'Site A', fuelQuantity: '1200', fuelRate: '2.6', totalCost: '3120.00', status: 'COMPLETED', siteLocation: 'Site A' },
    { id: 3, transferType: 'Internal Consumption (Depot → Machine)', date: '2026-03-28', time: '11:45', referenceNumber: 'REF-1023', sourceDepot: 'Site B', machineId: 'VR-09', operator: 'John Doe', fuelQuantity: '450', fuelRate: '2.7', totalCost: '1215.00', status: 'COMPLETED', siteLocation: 'Site B' }
  ]);

  const addOperationalLog = (log) => {
    setOperationalLogs(prev => [{ id: Date.now(), ...log }, ...prev]);
  };

  const addDieselLog = (log) => {
    setDieselLogs(prev => [{ id: Date.now(), ...log }, ...prev]);
  };

  const checkoutOperationalLog = (id, checkoutData) => {
    setOperationalLogs(prev => prev.map(log => {
      if (log.id === id) {
        // Calculate hours if start and end times exist
        let calculatedHours = log.hours;
        if (log.checkInTime && checkoutData.checkOutTime) {
          const [inH, inM] = log.checkInTime.split(':').map(Number);
          const [outH, outM] = checkoutData.checkOutTime.split(':').map(Number);
          const diffMin = (outH * 60 + outM) - (inH * 60 + inM);
          if (diffMin > 0) calculatedHours = (diffMin / 60).toFixed(2);
        }

        return {
          ...log,
          ...checkoutData,
          hours: calculatedHours,
          status: 'COMPLETED'
        };
      }
      return log;
    }));
  };

  const addFuelTransfer = (transfer) => {
    setFuelTransfers(prev => [{ id: Date.now(), ...transfer }, ...prev]);
  };

  return (
    <LogContext.Provider value={{
      operationalLogs, setOperationalLogs, addOperationalLog, checkoutOperationalLog,
      dieselLogs, setDieselLogs, addDieselLog,
      fuelTransfers, setFuelTransfers, addFuelTransfer
    }}>
      {children}
    </LogContext.Provider>
  );
};

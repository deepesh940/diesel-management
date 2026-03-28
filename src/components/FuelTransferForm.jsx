import React, { useState, useEffect } from 'react';
import { Camera, Calendar, Clock, ChevronDown, Package, Truck, Fuel, MapPin } from 'lucide-react';
import { useLogContext } from '../context/LogContext';

export default function FuelTransferForm({ onClose }) {
  const [formData, setFormData] = useState({
    transferType: '',
    date: new Date().toISOString().split('T')[0],
    time: new Date().toTimeString().slice(0, 5),
    referenceNumber: '',
    
    // Case 1: External Purchase
    vendor: '',
    destinationDepot: '',
    
    // Case 2: Depot to Depot
    sourceDepot: '',
    // destinationDepot shared with Case 1
    
    // Case 3: Internal Consumption
    // sourceDepot shared with Case 2
    machineId: '',
    operator: '',
    
    fuelQuantity: '',
    fuelRate: '',
    totalCost: '',
    
    siteLocation: '',
    project: '',
    
    remarks: '',
    attachment: null
  });

  const [errors, setErrors] = useState({});
  const { addFuelTransfer } = useLogContext();

  // Auto-calculate Total Cost
  useEffect(() => {
    if (formData.fuelQuantity && formData.fuelRate) {
      const total = (parseFloat(formData.fuelQuantity) * parseFloat(formData.fuelRate)).toFixed(2);
      setFormData(prev => ({ ...prev, totalCost: total }));
    }
  }, [formData.fuelQuantity, formData.fuelRate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.transferType) newErrors.transferType = 'Transfer Type is mandatory';
    if (!formData.fuelQuantity || parseFloat(formData.fuelQuantity) <= 0) newErrors.fuelQuantity = 'Quantity must be > 0';
    
    if (formData.transferType === 'External Purchase') {
      if (!formData.vendor) newErrors.vendor = 'Vendor is mandatory';
      if (!formData.destinationDepot) newErrors.destinationDepot = 'Destination Depot is mandatory';
    } else if (formData.transferType === 'Depot to Depot Transfer') {
      if (!formData.sourceDepot) newErrors.sourceDepot = 'Source Depot is mandatory';
      if (!formData.destinationDepot) newErrors.destinationDepot = 'Destination Depot is mandatory';
      if (formData.sourceDepot && formData.destinationDepot && formData.sourceDepot === formData.destinationDepot) {
        newErrors.destinationDepot = 'Source and Destination must not be the same';
      }
    } else if (formData.transferType === 'Internal Consumption (Depot → Machine)') {
      if (!formData.sourceDepot) newErrors.sourceDepot = 'Source Depot is mandatory';
      if (!formData.machineId) newErrors.machineId = 'Machine ID is mandatory';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      addFuelTransfer({
        ...formData,
        status: 'COMPLETED'
      });
      alert('Fuel Transfer recorded successfully!');
      onClose();
    }
  };

  const SectionTitle = ({ title }) => (
    <div className="col-span-full mb-2 border-b pb-2 pt-4">
      <h3 className="text-[15px] font-semibold text-gray-800">{title}</h3>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="flex flex-col h-full bg-white relative">
      <div className="flex-1 space-y-4 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
          
          <SectionTitle title="1. Transfer Details" />
          
          <div className="flex flex-col space-y-1.5 col-span-full">
            <label className="text-sm font-medium text-gray-700">Transfer Type <span className="text-red-500">*</span></label>
            <div className="relative">
              <select 
                name="transferType" 
                value={formData.transferType} 
                onChange={handleChange} 
                className={`w-full border rounded-md p-2.5 text-sm outline-none bg-white ${errors.transferType ? 'border-red-500':'border-gray-300 focus:border-brand-blue'}`}
              >
                <option value="">Select Transfer Type</option>
                <option value="External Purchase">External Purchase (Vendor → Depot)</option>
                <option value="Depot to Depot Transfer">Depot to Depot Transfer</option>
                <option value="Internal Consumption (Depot → Machine)">Internal Consumption (Depot → Machine)</option>
              </select>
              <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-3 pointer-events-none" />
            </div>
            {errors.transferType && <span className="text-xs text-red-500">{errors.transferType}</span>}
          </div>

          <div className="flex flex-col space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Date</label>
            <input type="date" name="date" value={formData.date} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2.5 text-sm outline-none focus:border-brand-blue" />
          </div>

          <div className="flex flex-col space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Time</label>
            <input type="time" name="time" value={formData.time} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2.5 text-sm outline-none focus:border-brand-blue" />
          </div>

          <div className="flex flex-col space-y-1.5 col-span-full md:col-span-1">
            <label className="text-sm font-medium text-gray-700">Reference Number <span className="text-gray-400 font-normal">(Optional)</span></label>
            <input type="text" name="referenceNumber" value={formData.referenceNumber} onChange={handleChange} placeholder="e.g. REF-12345" className="w-full border border-gray-300 rounded-md p-2.5 text-sm outline-none focus:border-brand-blue" />
          </div>

          {/* 2. Section: Source & Destination (Dynamic) */}
          {formData.transferType && <SectionTitle title="2. Source & Destination" />}

          {formData.transferType === 'External Purchase' && (
            <>
              <div className="flex flex-col space-y-1.5">
                <label className="text-sm font-medium text-gray-700">Source (Vendor) <span className="text-red-500">*</span></label>
                <div className="relative">
                  <select name="vendor" value={formData.vendor} onChange={handleChange} className={`w-full border rounded-md p-2.5 text-sm outline-none bg-white ${errors.vendor ? 'border-red-500':'border-gray-300 focus:border-brand-blue'}`}>
                    <option value="">Select Vendor</option>
                    <option value="Petronas">Petronas</option>
                    <option value="Shell">Shell</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-3 pointer-events-none" />
                </div>
                {errors.vendor && <span className="text-xs text-red-500">{errors.vendor}</span>}
              </div>
              <div className="flex flex-col space-y-1.5">
                <label className="text-sm font-medium text-gray-700">Destination Depot <span className="text-red-500">*</span></label>
                <div className="relative">
                  <select name="destinationDepot" value={formData.destinationDepot} onChange={handleChange} className={`w-full border rounded-md p-2.5 text-sm outline-none bg-white ${errors.destinationDepot ? 'border-red-500':'border-gray-300 focus:border-brand-blue'}`}>
                    <option value="">Select Depot</option>
                    <option value="Main Depo">Main Depo</option>
                    <option value="Site A">Site A</option>
                    <option value="Site B">Site B</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-3 pointer-events-none" />
                </div>
                {errors.destinationDepot && <span className="text-xs text-red-500">{errors.destinationDepot}</span>}
              </div>
            </>
          )}

          {formData.transferType === 'Depot to Depot Transfer' && (
            <>
              <div className="flex flex-col space-y-1.5">
                <label className="text-sm font-medium text-gray-700">Source Depot <span className="text-red-500">*</span></label>
                <div className="relative">
                  <select name="sourceDepot" value={formData.sourceDepot} onChange={handleChange} className={`w-full border rounded-md p-2.5 text-sm outline-none bg-white ${errors.sourceDepot ? 'border-red-500':'border-gray-300 focus:border-brand-blue'}`}>
                    <option value="">Select Depot</option>
                    <option value="Main Depo">Main Depo</option>
                    <option value="Site A">Site A</option>
                    <option value="Site B">Site B</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-3 pointer-events-none" />
                </div>
                {errors.sourceDepot && <span className="text-xs text-red-500">{errors.sourceDepot}</span>}
              </div>
              <div className="flex flex-col space-y-1.5">
                <label className="text-sm font-medium text-gray-700">Destination Depot <span className="text-red-500">*</span></label>
                <div className="relative">
                  <select name="destinationDepot" value={formData.destinationDepot} onChange={handleChange} className={`w-full border rounded-md p-2.5 text-sm outline-none bg-white ${errors.destinationDepot ? 'border-red-500':'border-gray-300 focus:border-brand-blue'}`}>
                    <option value="">Select Depot</option>
                    <option value="Main Depo">Main Depo</option>
                    <option value="Site A">Site A</option>
                    <option value="Site B">Site B</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-3 pointer-events-none" />
                </div>
                {errors.destinationDepot && <span className="text-xs text-red-500">{errors.destinationDepot}</span>}
              </div>
            </>
          )}

          {formData.transferType === 'Internal Consumption (Depot → Machine)' && (
            <>
              <div className="flex flex-col space-y-1.5">
                <label className="text-sm font-medium text-gray-700">Source Depot <span className="text-red-500">*</span></label>
                <div className="relative">
                  <select name="sourceDepot" value={formData.sourceDepot} onChange={handleChange} className={`w-full border rounded-md p-2.5 text-sm outline-none bg-white ${errors.sourceDepot ? 'border-red-500':'border-gray-300 focus:border-brand-blue'}`}>
                    <option value="">Select Depot</option>
                    <option value="Main Depo">Main Depo</option>
                    <option value="Site A">Site A</option>
                    <option value="Site B">Site B</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-3 pointer-events-none" />
                </div>
                {errors.sourceDepot && <span className="text-xs text-red-500">{errors.sourceDepot}</span>}
              </div>
              <div className="flex flex-col space-y-1.5">
                <label className="text-sm font-medium text-gray-700">Machine ID <span className="text-red-500">*</span></label>
                <div className="relative">
                  <select name="machineId" value={formData.machineId} onChange={handleChange} className={`w-full border rounded-md p-2.5 text-sm outline-none bg-white ${errors.machineId ? 'border-red-500':'border-gray-300 focus:border-brand-blue'}`}>
                    <option value="">Select Machine</option>
                    <option value="MAC-001">MAC-001</option>
                    <option value="TM-12">TM-12</option>
                    <option value="VR-09">VR-09</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-3 pointer-events-none" />
                </div>
                {errors.machineId && <span className="text-xs text-red-500">{errors.machineId}</span>}
              </div>
               <div className="flex flex-col space-y-1.5 col-span-full md:col-span-1">
                <label className="text-sm font-medium text-gray-700">Operator <span className="text-gray-400 font-normal">(Optional)</span></label>
                <div className="relative">
                  <select name="operator" value={formData.operator} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2.5 text-sm outline-none bg-white focus:border-brand-blue">
                    <option value="">Select Operator</option>
                    <option value="John Doe">John Doe</option>
                    <option value="Jane Smith">Jane Smith</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-3 pointer-events-none" />
                </div>
              </div>
            </>
          )}

          <SectionTitle title="3. Fuel Details" />

          <div className="flex flex-col space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Fuel Quantity (Liters) <span className="text-red-500">*</span></label>
            <input type="number" name="fuelQuantity" value={formData.fuelQuantity} onChange={handleChange} placeholder="e.g. 1000" min="0" step="0.1" className={`w-full border rounded-md p-2.5 text-sm outline-none ${errors.fuelQuantity ? 'border-red-500':'border-gray-300 focus:border-brand-blue'}`} />
            {errors.fuelQuantity && <span className="text-xs text-red-500">{errors.fuelQuantity}</span>}
          </div>

          <div className="flex flex-col space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Fuel Rate <span className="text-gray-400 font-normal">(Optional)</span></label>
            <input type="number" name="fuelRate" value={formData.fuelRate} onChange={handleChange} placeholder="0.00" min="0" step="0.01" className="w-full border border-gray-300 rounded-md p-2.5 text-sm outline-none focus:border-brand-blue" />
          </div>

          <div className="flex flex-col space-y-1.5 col-span-full md:col-span-1">
            <label className="text-sm font-medium text-gray-700">Total Cost</label>
            <input type="number" name="totalCost" value={formData.totalCost} onChange={handleChange} placeholder="0.00" min="0" step="0.01" className="w-full border border-gray-300 rounded-md p-2.5 text-sm outline-none focus:border-brand-blue bg-gray-50" />
          </div>

          <SectionTitle title="4. Location & Project Context" />

          <div className="flex flex-col space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Site Location <span className="text-gray-400 font-normal">(Optional)</span></label>
            <div className="relative">
              <select name="siteLocation" value={formData.siteLocation} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2.5 text-sm outline-none bg-white focus:border-brand-blue">
                <option value="">Select Location</option>
                <option value="Main Depo">Main Depo</option>
                <option value="Site A">Site A</option>
                <option value="Site B">Site B</option>
              </select>
              <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-3 pointer-events-none" />
            </div>
          </div>

          <div className="flex flex-col space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Project <span className="text-gray-400 font-normal">(Optional)</span></label>
            <div className="relative">
              <select name="project" value={formData.project} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2.5 text-sm outline-none bg-white focus:border-brand-blue">
                <option value="">Select Project</option>
                <option value="Road Works">Road Works</option>
                <option value="Bridge Repair">Bridge Repair</option>
              </select>
              <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-3 pointer-events-none" />
            </div>
          </div>

          <SectionTitle title="5. Supporting Information" />

          <div className="col-span-full flex flex-col space-y-2">
            <label className="text-sm font-bold text-gray-700">Remarks</label>
            <textarea 
              name="remarks" 
              value={formData.remarks} 
              onChange={handleChange} 
              rows="3" 
              placeholder="Add any additional notes here..." 
              className="w-full border-2 border-gray-200 rounded-lg p-3 text-sm outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/20 transition-all resize-y"
            ></textarea>
          </div>

          <div className="col-span-full flex flex-col space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Attachment / Photo (Optional)</label>
            <button type="button" className="w-full border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center text-gray-500 hover:bg-gray-50 hover:border-gray-400 transition-colors">
              <Camera className="w-6 h-6 mb-2 text-gray-400" />
              <span className="text-sm">Click to capture or upload</span>
            </button>
          </div>

          {/* 6. Section: Transfer Summary (UI Only) */}
          <SectionTitle title="6. Transfer Summary" />
          
          <div className="col-span-full bg-gray-50 rounded-xl border border-gray-200 p-5 space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <div className="flex flex-col">
                <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Source Balance</span>
                <span className="text-lg font-bold text-gray-900">5,000.00 L</span>
              </div>
              <div className="flex flex-col items-center">
                 <Truck className="w-5 h-5 text-brand-blue mb-1" />
                 <span className="text-xs font-bold text-brand-blue">-{formData.fuelQuantity || '0'} L</span>
              </div>
              <div className="flex flex-col text-right">
                <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">New Balance</span>
                <span className="text-lg font-bold text-green-600">{(5000 - (parseFloat(formData.fuelQuantity) || 0)).toLocaleString()} L</span>
              </div>
            </div>
            
            <div className="pt-3 border-t border-gray-200 flex items-center justify-between">
              <div className="flex items-center">
                 <Package className="w-4 h-4 text-gray-400 mr-2" />
                 <span className="text-sm font-medium text-gray-600">Inventory impact confirmed</span>
              </div>
               <span className="text-xs font-bold text-brand-blue px-2 py-0.5 bg-blue-50 rounded uppercase tracking-tight">System Validated</span>
            </div>
          </div>

        </div>
      </div>

      <div className="fixed bottom-0 right-0 w-full max-w-2xl sm:max-w-[800px] bg-white border-t p-4 px-6 flex justify-end space-x-3 z-10 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <button type="button" onClick={onClose} className="px-5 py-2.5 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
          Cancel
        </button>
        <button type="submit" className="px-5 py-2.5 bg-brand-blue text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm">
          Submit Transfer
        </button>
      </div>
    </form>
  );
}

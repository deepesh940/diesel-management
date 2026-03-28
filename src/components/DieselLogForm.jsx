import React, { useState, useEffect } from 'react';
import { Camera, Calendar, Clock, ChevronDown } from 'lucide-react';
import { useLogContext } from '../context/LogContext';

export default function DieselLogForm({ onClose }) {
  const [formData, setFormData] = useState({
    machineId: '', date: new Date().toISOString().split('T')[0], time: new Date().toTimeString().slice(0, 5), operator: '',
    source: '', fuelQuantity: '', fuelRate: '', cost: '',
    odometer: '', 
    checkInHours: '', checkOutHours: '', totalHours: '',
    siteLocation: '', project: '', zone: '',
    remarks: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    // Auto calculate cost
    if (formData.fuelQuantity && formData.fuelRate) {
      setFormData(prev => ({
        ...prev,
        cost: (parseFloat(prev.fuelQuantity) * parseFloat(prev.fuelRate)).toFixed(2)
      }));
    }
  }, [formData.fuelQuantity, formData.fuelRate]);

  useEffect(() => {
    // Auto calculate Total Hours
    if (formData.checkInHours && formData.checkOutHours) {
      const total = parseFloat(formData.checkOutHours) - parseFloat(formData.checkInHours);
      setFormData(prev => ({
        ...prev,
        totalHours: total > 0 ? total.toFixed(2) : ''
      }));
    }
  }, [formData.checkInHours, formData.checkOutHours]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // clear error
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.machineId) newErrors.machineId = 'Machine ID is mandatory';
    if (!formData.date) newErrors.date = 'Date is mandatory';
    if (!formData.fuelQuantity || parseFloat(formData.fuelQuantity) <= 0) newErrors.fuelQuantity = 'Fuel Quantity must be > 0';
    
    if (formData.checkInHours && formData.checkOutHours) {
      if (parseFloat(formData.checkOutHours) < parseFloat(formData.checkInHours)) {
        newErrors.checkOutHours = 'Check-Out must be ≥ Check-In';
      }
    }
    
    if (!formData.odometer) {
      newErrors.odometer = 'Odometer Reading is mandatory';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const { addDieselLog } = useLogContext();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      addDieselLog({
        ...formData,
        qty: formData.fuelQuantity || '0',
        rate: formData.fuelRate || '0',
        location: formData.siteLocation || 'N/A',
        status: 'ACTIVE'
      });
      alert('Diesel Log added successfully!');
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
          
          <SectionTitle title="1. Basic Information" />
          
          <div className="flex flex-col space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Machine ID <span className="text-red-500">*</span></label>
            <div className="relative">
              <select name="machineId" value={formData.machineId} onChange={handleChange} className={`w-full border rounded-md p-2.5 text-sm outline-none bg-white ${errors.machineId ? 'border-red-500':'border-gray-300 focus:border-blue-400'}`}>
                <option value="">Search / Select Machine</option>
                <option value="MAC-001">MAC-001 (Excavator)</option>
                <option value="MAC-002">MAC-002 (Truck)</option>
              </select>
              <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-3 pointer-events-none" />
            </div>
            {errors.machineId && <span className="text-xs text-red-500">{errors.machineId}</span>}
          </div>

          <div className="flex flex-col space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Operator</label>
            <div className="relative">
              <select name="operator" value={formData.operator} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2.5 text-sm outline-none bg-white focus:border-blue-400">
                <option value="">Select Operator (Optional)</option>
                <option value="John Doe">John Doe</option>
                <option value="Alice Smith">Alice Smith</option>
              </select>
              <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-3 pointer-events-none" />
            </div>
          </div>

          <div className="flex flex-col space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Date <span className="text-red-500">*</span></label>
            <div className="relative">
              <input type="date" name="date" value={formData.date} onChange={handleChange} className={`w-full border rounded-md p-2.5 text-sm outline-none pr-10 ${errors.date ? 'border-red-500':'border-gray-300 focus:border-blue-400'}`} />
            </div>
            {errors.date && <span className="text-xs text-red-500">{errors.date}</span>}
          </div>

          <div className="flex flex-col space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Time</label>
            <div className="relative">
              <input type="time" name="time" value={formData.time} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2.5 text-sm outline-none focus:border-blue-400" />
            </div>
          </div>

          <SectionTitle title="2. Diesel Details" />

          <div className="flex flex-col space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Source of Diesel</label>
            <div className="relative">
              <select name="source" value={formData.source} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2.5 text-sm outline-none bg-white focus:border-blue-400">
                <option value="">Select Source</option>
                <option value="Internal Tank">Internal Tank</option>
                <option value="Vendor">Vendor</option>
                <option value="External Purchase">External Purchase</option>
              </select>
              <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-3 pointer-events-none" />
            </div>
          </div>

          <div className="flex flex-col space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Fuel Quantity (Liters) <span className="text-red-500">*</span></label>
            <input type="number" name="fuelQuantity" value={formData.fuelQuantity} onChange={handleChange} placeholder="e.g. 50" min="0" step="0.1" className={`w-full border rounded-md p-2.5 text-sm outline-none ${errors.fuelQuantity ? 'border-red-500':'border-gray-300 focus:border-blue-400'}`} />
            {errors.fuelQuantity && <span className="text-xs text-red-500">{errors.fuelQuantity}</span>}
          </div>

          <div className="flex flex-col space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Fuel Rate <span className="text-gray-400 font-normal">(Optional)</span></label>
            <input type="number" name="fuelRate" value={formData.fuelRate} onChange={handleChange} placeholder="0.00" min="0" step="0.01" className="w-full border border-gray-300 rounded-md p-2.5 text-sm outline-none focus:border-blue-400" />
          </div>

          <div className="flex flex-col space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Cost</label>
            <input type="number" name="cost" value={formData.cost} onChange={handleChange} placeholder="0.00" min="0" step="0.01" className="w-full border border-gray-300 rounded-md p-2.5 text-sm outline-none focus:border-blue-400 bg-gray-50" />
          </div>

          <SectionTitle title="3. Machine Usage Tracking" />
          
          <div className="col-span-full">
            <p className="text-sm text-gray-500 mb-4 bg-gray-50 p-2 rounded border border-gray-100 italic">Capture current machine mileage to track efficiency.</p>
          </div>

          <div className="flex flex-col space-y-1.5 col-span-full">
            <label className="text-sm font-medium text-gray-700">Odometer Reading <span className="text-red-500">*</span></label>
            <input type="number" name="odometer" value={formData.odometer} onChange={handleChange} placeholder="e.g. 15400" min="0" className={`w-full border rounded-md p-2.5 text-sm outline-none ${errors.odometer ? 'border-red-500':'border-gray-300 focus:border-blue-400'}`} />
            {errors.odometer && <span className="text-xs text-red-500">{errors.odometer}</span>}
          </div>

          <SectionTitle title="4. Operating Hours" />

          <div className="flex flex-col space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Check-In Hours</label>
            <input type="number" name="checkInHours" value={formData.checkInHours} onChange={handleChange} placeholder="Start hours" min="0" step="0.1" className="w-full border border-gray-300 rounded-md p-2.5 text-sm outline-none focus:border-blue-400" />
          </div>

          <div className="flex flex-col space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Check-Out Hours</label>
            <input type="number" name="checkOutHours" value={formData.checkOutHours} onChange={handleChange} placeholder="End hours" min="0" step="0.1" className={`w-full border rounded-md p-2.5 text-sm outline-none ${errors.checkOutHours ? 'border-red-500':'border-gray-300 focus:border-blue-400'}`} />
            {errors.checkOutHours && <span className="text-xs text-red-500">{errors.checkOutHours}</span>}
          </div>

          <div className="flex flex-col space-y-1.5 col-span-full md:col-span-1">
            <label className="text-sm font-medium text-gray-700">Total Hours</label>
            <input type="text" name="totalHours" value={formData.totalHours} readOnly placeholder="Auto-calculated" className="w-full border border-gray-200 rounded-md p-2.5 text-sm outline-none bg-gray-100 text-gray-500 cursor-not-allowed" />
          </div>

          <SectionTitle title="5. Location & Project Mapping" />

          <div className="flex flex-col space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Site Location</label>
            <div className="relative">
              <select name="siteLocation" value={formData.siteLocation} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2.5 text-sm outline-none bg-white focus:border-blue-400">
                <option value="">Select / Search Location</option>
                <option value="Site A">Site A - Northern Ridge</option>
                <option value="Site B">Site B - Central City</option>
              </select>
              <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-3 pointer-events-none" />
            </div>
          </div>

          <div className="flex flex-col space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Project</label>
            <div className="relative">
              <select name="project" value={formData.project} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2.5 text-sm outline-none bg-white focus:border-blue-400">
                <option value="">Select Project</option>
                <option value="Roadways">Highway Expansion</option>
                <option value="Residential">Residential Complex</option>
              </select>
              <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-3 pointer-events-none" />
            </div>
          </div>

          <div className="flex flex-col space-y-1.5 col-span-full md:col-span-1">
            <label className="text-sm font-medium text-gray-700">Zone / Area <span className="text-gray-400 font-normal">(Optional)</span></label>
            <input type="text" name="zone" value={formData.zone} onChange={handleChange} placeholder="e.g. Sector 5" className="w-full border border-gray-300 rounded-md p-2.5 text-sm outline-none focus:border-blue-400" />
          </div>

          <SectionTitle title="6. Photos" />
          
          <div className="col-span-full flex space-x-2 items-center mb-1">
            <Camera className="w-4 h-4 text-ブランド-blue" />
            <span className="text-xs font-semibold text-brand-blue bg-blue-50 px-2 py-0.5 rounded">Live Camera Capture Only</span>
          </div>

          <div className="flex flex-col space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Photo (Before)</label>
            <button type="button" className="w-full border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center text-gray-500 hover:bg-gray-50 hover:border-gray-400 transition-colors">
              <Camera className="w-6 h-6 mb-2 text-gray-400" />
              <span className="text-sm">Click to capture</span>
            </button>
          </div>

          <div className="flex flex-col space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Photo (After)</label>
            <button type="button" className="w-full border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center text-gray-500 hover:bg-gray-50 hover:border-gray-400 transition-colors">
              <Camera className="w-6 h-6 mb-2 text-gray-400" />
              <span className="text-sm">Click to capture</span>
            </button>
          </div>

          <div className="col-span-full flex flex-col space-y-2">
            <label className="text-sm font-bold text-gray-700">7. Remarks</label>
            <textarea 
              name="remarks" 
              value={formData.remarks} 
              onChange={handleChange} 
              rows="4" 
              placeholder="Add any additional notes here..." 
              className="w-full border-2 border-gray-200 rounded-lg p-3 text-sm outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/20 transition-all resize-y min-h-[100px]"
            ></textarea>
          </div>

        </div>
      </div>

      {/* Floating Action footer spanning drawer width */}
      <div className="fixed bottom-0 right-0 w-full max-w-2xl sm:max-w-[800px] bg-white border-t p-4 px-6 flex justify-end space-x-3 z-10 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <button type="button" onClick={onClose} className="px-5 py-2.5 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
          Cancel
        </button>
        <button type="submit" className="px-5 py-2.5 bg-brand-blue text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm">
          Submit
        </button>
      </div>
    </form>
  );
}

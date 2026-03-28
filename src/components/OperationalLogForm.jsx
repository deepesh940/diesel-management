import React, { useState, useEffect } from 'react';
import { Camera, MapPin, ChevronDown } from 'lucide-react';
import { useLogContext } from '../context/LogContext';

export default function OperationalLogForm({ onClose }) {
  const [formData, setFormData] = useState({
    machineId: '', operator: '', date: new Date().toISOString().split('T')[0],
    checkInTime: '', odometerStart: '', totalWorkingHours: '',
    siteLocation: '', project: '', workType: '', status: 'ACTIVE',
    tripsCompleted: '', quantityMoved: '', quantityUnit: 'tons', distanceCovered: '',
    remarks: ''
  });

  const [errors, setErrors] = useState({});

  // No longer auto-calculating hours in form because Check-Out happens later.

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.machineId) newErrors.machineId = 'Machine ID is mandatory';
    if (!formData.operator) newErrors.operator = 'Operator is mandatory';
    if (!formData.checkInTime) newErrors.checkInTime = 'Check-In Time is mandatory';
    if (!formData.odometerStart) newErrors.odometerStart = 'Odometer Start is mandatory';
    if (!formData.project) newErrors.project = 'Project is mandatory';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const { addOperationalLog } = useLogContext();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      addOperationalLog({
        ...formData,
        hours: formData.totalWorkingHours || '0',
        location: formData.siteLocation || 'N/A',
        productivity: formData.quantityMoved || '0',
        status: formData.status || 'ACTIVE'
      });
      alert('Operational Log added successfully!');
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
                <option value="">Select Machine</option>
                <option value="MAC-001">MAC-001</option>
                <option value="MAC-002">MAC-002</option>
              </select>
              <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-3 pointer-events-none" />
            </div>
            {errors.machineId && <span className="text-xs text-red-500">{errors.machineId}</span>}
          </div>

          <div className="flex flex-col space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Operator <span className="text-red-500">*</span></label>
            <div className="relative">
              <select name="operator" value={formData.operator} onChange={handleChange} className={`w-full border rounded-md p-2.5 text-sm outline-none bg-white ${errors.operator ? 'border-red-500':'border-gray-300 focus:border-blue-400'}`}>
                <option value="">Select Operator</option>
                <option value="John Doe">John Doe</option>
                <option value="Jane Smith">Jane Smith</option>
              </select>
              <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-3 pointer-events-none" />
            </div>
            {errors.operator && <span className="text-xs text-red-500">{errors.operator}</span>}
          </div>

          <div className="flex flex-col space-y-1.5 col-span-full md:col-span-1">
            <label className="text-sm font-medium text-gray-700">Date</label>
            <input type="date" name="date" value={formData.date} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2.5 text-sm outline-none focus:border-blue-400" />
          </div>

          <SectionTitle title="2. Time & Odometer Tracking" />

          <div className="flex flex-col space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Check-In Time <span className="text-red-500">*</span></label>
            <input type="time" name="checkInTime" value={formData.checkInTime} onChange={handleChange} className={`w-full border rounded-md p-2.5 text-sm outline-none ${errors.checkInTime ? 'border-red-500':'border-gray-300 focus:border-blue-400'}`} />
            {errors.checkInTime && <span className="text-xs text-red-500">{errors.checkInTime}</span>}
          </div>

          <div className="flex flex-col space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Odometer Start Reading <span className="text-red-500">*</span></label>
            <input type="number" name="odometerStart" value={formData.odometerStart} onChange={handleChange} placeholder="e.g. 15400" className={`w-full border rounded-md p-2.5 text-sm outline-none ${errors.odometerStart ? 'border-red-500':'border-gray-300 focus:border-blue-400'}`} />
            {errors.odometerStart && <span className="text-xs text-red-500">{errors.odometerStart}</span>}
          </div>

          <SectionTitle title="3. Location & Project" />

          <div className="flex flex-col space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Site Location</label>
            <div className="flex space-x-2">
              <div className="relative flex-1">
                <select name="siteLocation" value={formData.siteLocation} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2.5 text-sm outline-none bg-white focus:border-blue-400">
                  <option value="">Select Location</option>
                  <option value="Site A">Site A</option>
                </select>
                <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-3 pointer-events-none" />
              </div>
              <button type="button" className="px-3 py-2 border border-gray-300 rounded-md bg-white hover:bg-gray-50 text-gray-600 tooltip" title="Capture GPS">
                <MapPin className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="flex flex-col space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Project <span className="text-red-500">*</span></label>
            <div className="relative">
              <select name="project" value={formData.project} onChange={handleChange} className={`w-full border rounded-md p-2.5 text-sm outline-none bg-white ${errors.project ? 'border-red-500':'border-gray-300 focus:border-blue-400'}`}>
                <option value="">Select Project</option>
                <option value="Residential">Residential Construction</option>
                <option value="Highway">Highway Maintenance</option>
              </select>
              <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-3 pointer-events-none" />
            </div>
            {errors.project && <span className="text-xs text-red-500">{errors.project}</span>}
          </div>

          <div className="flex flex-col space-y-1.5 col-span-full md:col-span-1">
            <label className="text-sm font-medium text-gray-700">Work Type</label>
            <div className="relative">
              <select name="workType" value={formData.workType} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2.5 text-sm outline-none bg-white focus:border-blue-400">
                <option value="">Select Work Type</option>
                <option value="Excavation">Excavation</option>
                <option value="Transportation">Transportation</option>
                <option value="Lifting">Lifting</option>
                <option value="Idle">Idle</option>
                <option value="Others">Others</option>
              </select>
              <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-3 pointer-events-none" />
            </div>
          </div>

          <SectionTitle title="4. Output / Productivity (Optional)" />

          <div className="flex flex-col space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Total Working Hours</label>
            <input type="text" name="totalWorkingHours" value={formData.totalWorkingHours} readOnly placeholder="Auto-calculated at Checkout" className="w-full border border-gray-200 rounded-md p-2.5 text-sm outline-none bg-gray-100 text-gray-500 cursor-not-allowed" />
          </div>

          <div className="flex flex-col space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Trips Completed</label>
            <input type="number" name="tripsCompleted" value={formData.tripsCompleted} onChange={handleChange} placeholder="e.g. 15" min="0" className="w-full border border-gray-300 rounded-md p-2.5 text-sm outline-none focus:border-blue-400" />
          </div>

          <div className="flex flex-col space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Quantity Moved</label>
            <div className="flex space-x-2">
              <input type="number" name="quantityMoved" value={formData.quantityMoved} onChange={handleChange} placeholder="e.g. 120" min="0" className="flex-1 border border-gray-300 rounded-md p-2.5 text-sm outline-none focus:border-blue-400" />
              <div className="relative w-24">
                <select name="quantityUnit" value={formData.quantityUnit} onChange={handleChange} className="w-full border border-gray-300 rounded-md p-2.5 text-sm outline-none bg-white focus:border-blue-400 appearance-none">
                  <option value="tons">tons</option>
                  <option value="m3">m³</option>
                </select>
                <ChevronDown className="w-4 h-4 text-gray-400 absolute right-2 top-3 pointer-events-none" />
              </div>
            </div>
          </div>

          <div className="flex flex-col space-y-1.5 col-span-full md:col-span-1">
            <label className="text-sm font-medium text-gray-700">Distance Covered (km)</label>
            <input type="number" name="distanceCovered" value={formData.distanceCovered} onChange={handleChange} placeholder="e.g. 45" min="0" step="0.1" className="w-full border border-gray-300 rounded-md p-2.5 text-sm outline-none focus:border-blue-400" />
          </div>

          <SectionTitle title="5. Proof" />
          
          <div className="col-span-full flex space-x-2 items-center mb-1">
             <span className="text-xs font-semibold text-green-600 bg-green-50 border border-green-200 px-2 py-0.5 rounded flex items-center">
               <MapPin className="w-3 h-3 mr-1" /> GPS Auto-Tagging Enabled
             </span>
          </div>

          <div className="flex flex-col space-y-1.5 col-span-full">
            <label className="text-sm font-medium text-gray-700">Check-In Photo</label>
            <button type="button" className="w-full border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center text-gray-500 hover:bg-gray-50 hover:border-gray-400 transition-colors">
              <Camera className="w-6 h-6 mb-2 text-gray-400" />
              <span className="text-sm">Capture Check-In Photo</span>
            </button>
          </div>

          <SectionTitle title="6. Remarks" />
          <div className="col-span-full">
            <textarea 
              name="remarks" 
              value={formData.remarks} 
              onChange={handleChange} 
              rows="4" 
              placeholder="Add any operational notes here..." 
              className="w-full border-2 border-gray-200 rounded-lg p-3 text-sm outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/20 transition-all resize-y min-h-[100px]"
            ></textarea>
          </div>

        </div>
      </div>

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

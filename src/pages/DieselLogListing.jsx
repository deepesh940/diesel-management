import React, { useState } from 'react';
import { Plus, SlidersHorizontal, MapPin, Calendar, Droplet, DollarSign, Database, Tag } from 'lucide-react';
import { useOutletContext } from 'react-router-dom';
import { useLogContext } from '../context/LogContext';
import Drawer from '../components/Drawer';

export default function DieselLogListing() {
  const { setIsDieselOpen } = useOutletContext();
  const { dieselLogs } = useLogContext();
  const [selectedLog, setSelectedLog] = useState(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filters, setFilters] = useState({
    machineId: '',
    project: '',
    status: '',
    date: ''
  });
  
  // Filtering Logic
  const filteredLogs = dieselLogs.filter(log => {
    return (
      (!filters.machineId || log.machineId.toLowerCase().includes(filters.machineId.toLowerCase())) &&
      (!filters.project || (log.project || '').toLowerCase().includes(filters.project.toLowerCase())) &&
      (!filters.status || log.status === filters.status) &&
      (!filters.date || (log.date || '').includes(filters.date))
    );
  });

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  const totalPages = Math.ceil(filteredLogs.length / itemsPerPage);
  
  const paginatedLogs = filteredLogs.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const resetFilters = () => {
    setFilters({ machineId: '', project: '', status: '', date: '' });
  };
  
  return (
    <div className="w-full px-6 mx-auto relative pb-4 flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 mt-2">
        <div className="flex flex-col">
          <span className="text-[13px] font-medium text-brand-blue mb-0.5">Diesel</span>
          <h1 className="text-xl font-bold text-gray-900 leading-none">Log Listing</h1>
        </div>
        <button onClick={() => setIsDieselOpen(true)} className="flex items-center px-4 py-2 bg-brand-blue text-white rounded-md text-sm hover:bg-blue-700 shadow-sm transition-colors font-medium">
          <Plus className="w-4 h-4 mr-2" />
          Add Diesel Log
        </button>
      </div>
      
      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 flex-1">
        {paginatedLogs.map((log, i) => (
          <div 
            key={log.id || i}
            onClick={() => setSelectedLog(log)}
            className="bg-white rounded-md shadow-[0_2px_8px_-2px_rgba(0,0,0,0.05)] border border-gray-100 flex flex-col p-4 hover:shadow-md transition-shadow cursor-pointer relative"
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-brand-blue font-semibold text-[13px] leading-tight pr-4 uppercase truncate">{log.machineId}</h3>
              <span className={`text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                log.status === 'ACTIVE' 
                  ? 'bg-blue-50 text-blue-700 border border-blue-100' 
                  : 'bg-green-50 text-green-700 border border-green-100'
              }`}>
                {log.status}
              </span>
            </div>
            
            <div className="flex flex-col space-y-2.5 mb-4 flex-1">
               <div className="flex justify-between items-center text-[12px]">
                 <span className="text-gray-400 font-medium">Source</span>
                 <span className="text-gray-900 font-semibold truncate w-1/2 text-right">{log.source}</span>
               </div>
               <div className="flex justify-between items-center text-[12px]">
                 <span className="text-gray-400 font-medium">Fuel Qty (L)</span>
                 <span className="text-red-500 font-semibold truncate text-right">{log.qty || log.fuelQuantity}</span>
               </div>
               <div className="flex justify-between items-center text-[12px]">
                 <span className="text-gray-400 font-medium">Total Cost</span>
                 <span className="text-gray-900 font-semibold">${log.cost || '0.00'}</span>
               </div>
            </div>

            <div className="bg-[#f8f9fa] rounded p-3 space-y-2 mt-auto mb-3">
              <div className="flex items-center text-[11px] text-gray-800 font-medium">
                <MapPin className="w-3.5 h-3.5 mr-2 text-gray-400 stroke-[2] shrink-0" />
                <span className="truncate">{log.location || log.siteLocation}</span>
              </div>
              <div className="flex items-center text-[11px] text-gray-800 font-medium">
                <Calendar className="w-3.5 h-3.5 mr-2 text-gray-400 stroke-[2] shrink-0" />
                <span>{log.date} {log.time ? log.time : ''}</span>
              </div>
            </div>

            <button 
              onClick={(e) => { e.stopPropagation(); setSelectedLog(log); }}
              className="w-full py-2 bg-brand-blue/5 text-brand-blue hover:bg-brand-blue hover:text-white border border-brand-blue/10 rounded-md text-[13px] font-semibold transition-colors flex justify-center items-center shrink-0"
            >
              View Details
            </button>
          </div>
        ))}
      </div>
      
      {/* Right side floating filter button */}
      <div 
        onClick={() => setIsFilterOpen(true)}
        className="fixed right-0 top-32 bg-brand-blue text-white w-10 h-10 flex items-center justify-center rounded-l-lg cursor-pointer hover:bg-blue-700 shadow-lg z-40 transition-transform hover:-translate-x-1"
      >
        <SlidersHorizontal className="w-5 h-5" strokeWidth={2.5} />
      </div>

      {/* Filter Drawer */}
      <Drawer isOpen={isFilterOpen} onClose={() => setIsFilterOpen(false)} title="Filter Diesel Logs">
        <div className="flex flex-col h-full">
          <div className="flex-1 space-y-6">
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-gray-700">Machine ID</label>
              <input 
                type="text" 
                placeholder="Search machine..."
                value={filters.machineId}
                onChange={(e) => setFilters({...filters, machineId: e.target.value})}
                className="w-full border border-gray-300 rounded-lg p-2.5 text-sm outline-none focus:border-brand-blue"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-bold text-gray-700">Project</label>
              <input 
                type="text" 
                placeholder="Filter by project..."
                value={filters.project}
                onChange={(e) => setFilters({...filters, project: e.target.value})}
                className="w-full border border-gray-300 rounded-lg p-2.5 text-sm outline-none focus:border-brand-blue"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-bold text-gray-700">Status</label>
              <select 
                value={filters.status}
                onChange={(e) => setFilters({...filters, status: e.target.value})}
                className="w-full border border-gray-300 rounded-lg p-2.5 text-sm outline-none focus:border-brand-blue bg-white"
              >
                <option value="">All Statuses</option>
                <option value="ACTIVE">ACTIVE</option>
                <option value="COMPLETED">COMPLETED</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-bold text-gray-700">Date</label>
              <input 
                type="date" 
                value={filters.date}
                onChange={(e) => setFilters({...filters, date: e.target.value})}
                className="w-full border border-gray-300 rounded-lg p-2.5 text-sm outline-none focus:border-brand-blue"
              />
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 flex space-x-3">
            <button 
              onClick={resetFilters}
              className="flex-1 py-3 border border-gray-300 rounded-lg font-bold text-sm text-gray-600 hover:bg-gray-50 transition-colors"
            >
              Reset
            </button>
            <button 
              onClick={() => setIsFilterOpen(false)}
              className="flex-1 py-3 bg-brand-blue text-white rounded-lg font-bold text-sm hover:bg-blue-700 transition-colors shadow-lg"
            >
              Apply Filters
            </button>
          </div>
        </div>
      </Drawer>

      {/* Pagination Footer */}
      <div className="flex items-center justify-between pt-4 mt-4 border-t border-gray-100">
        <div className="text-[13px] font-bold text-gray-900">
          View {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, dieselLogs.length)} of {dieselLogs.length}
        </div>
        <div className="flex items-center space-x-2">
          <button 
            onClick={handlePrevPage}
            disabled={currentPage === 1}
            className={`w-8 h-8 flex items-center justify-center rounded border shadow-sm transition-colors ${currentPage === 1 ? 'bg-gray-50 text-gray-300 border-gray-100 cursor-not-allowed' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'}`}
          >
            &lt;
          </button>
          
          <div className="flex max-w-[150px] overflow-hidden space-x-1 px-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-8 h-8 shrink-0 flex items-center justify-center rounded border shadow-sm transition-colors text-sm font-medium ${currentPage === page ? 'bg-brand-blue text-white border-brand-blue' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'}`}
              >
                {page}
              </button>
            ))}
          </div>

          <button 
             onClick={handleNextPage}
             disabled={currentPage === totalPages || totalPages === 0}
             className={`w-8 h-8 flex items-center justify-center rounded border shadow-sm transition-colors ${currentPage === totalPages || totalPages === 0 ? 'bg-gray-50 text-gray-300 border-gray-100 cursor-not-allowed' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'}`}
          >
            &gt;
          </button>
          
          <div className="ml-4 flex items-center border border-gray-200 shadow-sm rounded px-3 py-1.5 bg-white font-medium text-gray-700 text-sm">
            <span className="mr-3">{itemsPerPage}</span>
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
          </div>
        </div>
      </div>

      {/* View Details Drawer */}
      <Drawer isOpen={!!selectedLog} onClose={() => setSelectedLog(null)} title={`Diesel Log Details: ${selectedLog?.machineId}`}>
        {selectedLog && (
          <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-6 border-b border-gray-100 pb-4">
              <div className={`px-2 py-0.5 text-[10px] font-bold rounded uppercase tracking-wide ${
                selectedLog.status === 'ACTIVE' 
                  ? 'bg-blue-50 text-blue-700 border border-blue-100' 
                  : 'bg-green-50 text-green-700 border border-green-100'
              }`}>
                {selectedLog.status}
              </div>
              <span className="text-gray-500 text-sm font-medium">{selectedLog.date} {selectedLog.time || ''}</span>
            </div>
            
            <div className="space-y-6">
              {/* Financials & Source */}
              <div>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 border-b pb-2">Diesel & Financial Details</h4>
                <div className="grid grid-cols-2 gap-x-6 gap-y-5">
                  <div className="flex flex-col">
                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center"><Database className="w-3.5 h-3.5 mr-1.5"/> Source</span>
                    <span className="text-sm font-bold text-gray-900">{selectedLog.source || 'N/A'}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center"><Tag className="w-3.5 h-3.5 mr-1.5"/> Fuel Rate</span>
                    <span className="text-sm font-bold text-gray-900">${selectedLog.rate || selectedLog.fuelRate || '0.00'}</span>
                  </div>
                  <div className="flex flex-col p-3 bg-blue-50/50 rounded border border-blue-100/50">
                    <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider mb-1 flex items-center"><Droplet className="w-3 h-3 mr-1.5 fill-blue-400"/> Qty (Liters)</span>
                    <span className="text-sm font-bold text-brand-blue">{selectedLog.qty || selectedLog.fuelQuantity || '0'} L</span>
                  </div>
                  <div className="flex flex-col p-3 bg-red-50/50 rounded border border-red-100/50">
                    <span className="text-[10px] font-bold text-red-400 uppercase tracking-wider mb-1 flex items-center"><DollarSign className="w-3 h-3 mr-1.5 text-red-400"/> Total Cost</span>
                    <span className="text-sm font-bold text-red-600">${selectedLog.cost || '0.00'}</span>
                  </div>
                </div>
              </div>

              {/* Machine Usage */}
              <div>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 border-b pb-2">Machine Usage</h4>
                <div className="grid grid-cols-2 gap-x-6 gap-y-5">
                  <div className="flex flex-col col-span-2">
                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">Odometer Reading</span>
                    <span className="text-sm font-bold text-gray-900">{selectedLog.odometer || 'N/A'} km</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">Check-In Hours</span>
                    <span className="text-sm font-bold text-gray-900">{selectedLog.checkInHours || 'N/A'}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">Check-Out Hours</span>
                    <span className="text-sm font-bold text-gray-900">{selectedLog.checkOutHours || 'N/A'}</span>
                  </div>
                </div>
              </div>

              {/* Location & Operator */}
              <div>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 border-b pb-2">Location & Assignment</h4>
                <div className="grid grid-cols-2 gap-x-6 gap-y-5">
                   <div className="flex flex-col">
                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">Operator</span>
                    <span className="text-sm font-bold text-gray-900">{selectedLog.operator || 'N/A'}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center"><MapPin className="w-3.5 h-3.5 mr-1.5"/> Project / Location</span>
                    <span className="text-sm font-bold text-gray-900">{selectedLog.project || 'N/A'} — {selectedLog.location || selectedLog.siteLocation || 'N/A'}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">Zone</span>
                    <span className="text-sm font-bold text-gray-900">{selectedLog.zone || 'N/A'}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">Receipt Ref</span>
                    <span className="text-sm font-bold text-gray-900 text-brand-blue">{selectedLog.receipt || 'None'}</span>
                  </div>
                </div>
              </div>

              {/* Remarks */}
              {selectedLog.remarks && (
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 border-b pb-2">Remarks</h4>
                  <p className="text-sm text-gray-700 bg-yellow-50/50 p-3 rounded border border-yellow-100/50 italic leading-relaxed">
                    "{selectedLog.remarks}"
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}

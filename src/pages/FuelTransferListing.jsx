import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { 
  Plus, 
  Search, 
  SlidersHorizontal, 
  MapPin, 
  Calendar, 
  ArrowRightLeft, 
  ArrowRight,
  TrendingUp,
  Package,
  Truck,
  Camera
} from 'lucide-react';
import { useLogContext } from '../context/LogContext';
import Drawer from '../components/Drawer';

export default function FuelTransferListing() {
  const { fuelTransfers } = useLogContext();
  const { setIsFuelTransferOpen } = useOutletContext();
  const [selectedTransfer, setSelectedTransfer] = useState(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filters, setFilters] = useState({
    type: '',
    site: '',
    status: '',
    date: ''
  });
  
  // Filtering Logic
  const filteredTransfers = fuelTransfers.filter(transfer => {
    return (
      (!filters.type || transfer.transferType.toLowerCase().includes(filters.type.toLowerCase())) &&
      (!filters.site || (transfer.siteLocation || '').toLowerCase().includes(filters.site.toLowerCase())) &&
      (!filters.status || (transfer.status || 'COMPLETED') === filters.status) &&
      (!filters.date || (transfer.date || '').includes(filters.date))
    );
  });

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  
  const totalPages = Math.ceil(filteredTransfers.length / itemsPerPage);
  const paginatedTransfers = filteredTransfers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePrevPage = () => setCurrentPage(prev => Math.max(prev - 1, 1));
  const handleNextPage = () => setCurrentPage(prev => Math.min(prev + 1, totalPages));

  return (
    <div className="w-full px-6 mx-auto relative pb-4 flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 mt-2">
        <div className="flex flex-col">
          <span className="text-[13px] font-medium text-brand-blue mb-0.5">Fuel Depot</span>
          <h1 className="text-xl font-bold text-gray-900 leading-none">Fuel Transfers</h1>
        </div>
        <button 
          onClick={() => setIsFuelTransferOpen(true)} 
          className="flex items-center px-4 py-2 bg-brand-blue text-white rounded-md text-sm hover:bg-blue-700 shadow-sm transition-colors font-medium"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Fuel Transfer
        </button>
      </div>
      
      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 flex-1">
        {paginatedTransfers.length === 0 ? (
          <div className="col-span-full flex flex-col items-center justify-center py-20 bg-white rounded-xl border-2 border-dashed border-gray-100">
            <ArrowRightLeft className="w-12 h-12 text-gray-200 mb-4" />
            <p className="text-gray-400 font-medium">No fuel transfers recorded yet.</p>
            <button 
              onClick={() => setIsFuelTransferOpen(true)}
              className="mt-4 text-brand-blue font-bold text-sm hover:underline"
            >
              Start your first transfer
            </button>
          </div>
        ) : (
          paginatedTransfers.map((transfer, i) => (
            <div 
              key={transfer.id || i}
              onClick={() => setSelectedTransfer(transfer)}
              className="bg-white rounded-md shadow-[0_2px_8px_-2px_rgba(0,0,0,0.05)] border border-gray-100 flex flex-col p-4 hover:shadow-md transition-all cursor-pointer relative h-fit"
            >
              {/* Top Section */}
              <div className="flex justify-between items-start mb-4">
                <div className="flex flex-col max-w-[70%]">
                  <h3 className="text-brand-blue font-bold text-[12px] leading-tight uppercase truncate">{transfer.transferType}</h3>
                  <span className="text-[10px] text-gray-400 font-bold tracking-tight">#{transfer.referenceNumber || 'NO-REF'}</span>
                </div>
                <span className={`text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                  (transfer.status || 'COMPLETED') === 'COMPLETED' 
                    ? 'bg-green-50 text-green-700 border border-green-100' 
                    : 'bg-blue-50 text-blue-700 border border-blue-100'
                }`}>
                  {transfer.status || 'COMPLETED'}
                </span>
              </div>
              
              {/* Transfer Details */}
              <div className="bg-gray-50/50 rounded-lg p-3 mb-4 space-y-3 border border-gray-50">
                 <div className="flex justify-between items-center text-[12px]">
                   <div className="flex flex-col">
                     <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">From</span>
                     <span className="text-gray-900 font-bold truncate max-w-[120px]">{transfer.vendor || transfer.sourceDepot || 'N/A'}</span>
                   </div>
                   <ArrowRight className="w-3.5 h-3.5 text-gray-300 mx-2" />
                   <div className="flex flex-col items-end">
                     <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">To</span>
                     <span className="text-gray-900 font-bold truncate max-w-[120px] text-right">{transfer.destinationDepot || transfer.machineId || 'N/A'}</span>
                   </div>
                 </div>
                 
                 <div className="pt-2 border-t border-gray-100 flex justify-between items-center">
                   <span className="text-[11px] font-bold text-gray-500 uppercase">Quantity</span>
                   <span className="text-sm font-black text-brand-blue">{transfer.fuelQuantity} L</span>
                 </div>
              </div>

              {/* Meta Info */}
              <div className="flex flex-col space-y-2 mb-4">
                <div className="flex items-center text-[11px] text-gray-600 font-semibold bg-gray-50 p-2 rounded">
                  <MapPin className="w-3.5 h-3.5 mr-2 text-gray-400 shrink-0" />
                  <span className="truncate">{transfer.siteLocation || 'Global'}</span>
                </div>
                <div className="flex items-center text-[11px] text-gray-500 font-medium px-2">
                  <Calendar className="w-3.5 h-3.5 mr-2 text-gray-300 shrink-0" />
                  <span>{transfer.date} {transfer.time}</span>
                </div>
              </div>

              <button 
                onClick={(e) => { e.stopPropagation(); setSelectedTransfer(transfer); }}
                className="w-full py-2 bg-brand-blue/5 text-brand-blue hover:bg-brand-blue hover:text-white border border-brand-blue/10 rounded-md text-[13px] font-bold transition-all flex justify-center items-center"
              >
                View Summary
              </button>
            </div>
          ))
        )}
      </div>
      
      {/* Right side floating filter button */}
      <div 
        onClick={() => setIsFilterOpen(true)}
        className="fixed right-0 top-32 bg-brand-blue text-white w-10 h-10 flex items-center justify-center rounded-l-lg cursor-pointer hover:bg-blue-700 shadow-lg z-40 transition-transform hover:-translate-x-1"
      >
        <SlidersHorizontal className="w-5 h-5" strokeWidth={2.5} />
      </div>

      {/* Filter Drawer */}
      <Drawer isOpen={isFilterOpen} onClose={() => setIsFilterOpen(false)} title="Filter Fuel Transfers">
        <div className="flex flex-col h-full">
          <div className="flex-1 space-y-6">
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-gray-700">Transfer Type</label>
              <select 
                value={filters.type}
                onChange={(e) => setFilters({...filters, type: e.target.value})}
                className="w-full border border-gray-300 rounded-lg p-2.5 text-sm outline-none focus:border-brand-blue bg-white"
              >
                <option value="">All Types</option>
                <option value="External">External Purchase</option>
                <option value="Depot to Depot">Depot to Depot</option>
                <option value="Internal">Internal Consumption</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-bold text-gray-700">Site Location</label>
              <input 
                type="text" 
                placeholder="Filter by site..."
                value={filters.site}
                onChange={(e) => setFilters({...filters, site: e.target.value})}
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
                <option value="COMPLETED">COMPLETED</option>
                <option value="PENDING">PENDING</option>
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
              onClick={() => setFilters({ type: '', site: '', status: '', date: '' })}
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
          View {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, fuelTransfers.length)} of {fuelTransfers.length}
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
        </div>
      </div>

      {/* Detail View Drawer */}
      <Drawer isOpen={!!selectedTransfer} onClose={() => setSelectedTransfer(null)} title={`Transfer Detail: ${selectedTransfer?.referenceNumber || 'Movement'}`}>
        {selectedTransfer && (
          <div className="space-y-6">
            <div className="bg-[#eff6ff] p-5 rounded-lg border border-blue-100 flex items-center justify-between shadow-sm">
              <div className="flex items-center">
                <div className="w-11 h-11 bg-brand-blue rounded-full flex items-center justify-center text-white mr-4 shadow-md">
                   <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                   <p className="text-[11px] text-brand-blue font-bold uppercase tracking-wider mb-0.5">Total Quantity</p>
                   <p className="text-2xl font-bold text-gray-900 leading-none">{selectedTransfer.fuelQuantity} L</p>
                </div>
              </div>
              <div className="text-right">
                 <p className="text-[11px] text-gray-400 font-bold uppercase tracking-wider mb-0.5">Unit Rate</p>
                 <p className="text-xl font-bold text-gray-700">${selectedTransfer.fuelRate || '0.00'}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-12 gap-y-8 px-1">
              <div className="space-y-2">
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Source</p>
                <div className="flex items-center text-[15px] font-bold text-gray-900">
                  <Package className="w-4 h-4 mr-2.5 text-gray-300" />
                  {selectedTransfer.vendor || selectedTransfer.sourceDepot}
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Destination</p>
                <div className="flex items-center text-[15px] font-bold text-gray-900">
                  <ArrowRight className="w-4 h-4 mr-2.5 text-[#00b050]" />
                  {selectedTransfer.destinationDepot || selectedTransfer.machineId}
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Operator</p>
                <p className="text-[15px] font-bold text-gray-900">{selectedTransfer.operator || 'N/A'}</p>
              </div>
              <div className="space-y-2">
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Project / Location</p>
                <div className="flex flex-col">
                  <span className="text-[15px] font-bold text-gray-900 leading-tight">{selectedTransfer.project || 'N/A'}</span>
                  <span className="text-[12px] font-medium text-gray-500 mt-1">{selectedTransfer.siteLocation || 'N/A'}</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider border-b pb-2">Financial & Inventory Impact</h4>
              <div className="bg-gray-50 rounded-lg p-5 border border-gray-100 grid grid-cols-2 gap-6">
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase font-bold text-gray-400 mb-1">Total Transaction Value</span>
                  <span className="text-xl font-bold text-brand-blue">${selectedTransfer.totalCost || (selectedTransfer.fuelQuantity * selectedTransfer.fuelRate).toFixed(2)}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase font-bold text-gray-400 mb-1">Inventory Status</span>
                  <div className="flex items-center text-green-600 font-bold text-sm">
                    <Truck className="w-4 h-4 mr-2" />
                    Updated & Verified
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
               <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider border-b pb-2">Supporting Information</h4>
               <div className="grid grid-cols-1 gap-4">
                 <div className="p-4 bg-gray-50 rounded-lg border border-gray-100 flex items-center justify-between">
                   <div className="flex items-center">
                     <Camera className="w-5 h-5 text-gray-300 mr-3" />
                     <span className="text-sm font-medium text-gray-500 italic">No attachments or photos provided</span>
                   </div>
                   <button className="text-[11px] font-bold text-brand-blue hover:underline">Upload Now</button>
                 </div>
                 <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                    <p className="text-[11px] font-bold text-gray-400 uppercase mb-2 tracking-tight">Remarks</p>
                    <p className="text-sm text-gray-700 italic">"{selectedTransfer.remarks || 'No remarks provided for this transfer.'}"</p>
                 </div>
               </div>
            </div>

            <div className="pt-6 flex justify-end">
               <button onClick={() => setSelectedTransfer(null)} className="px-8 py-2.5 bg-white border border-gray-200 text-gray-800 rounded-md font-bold text-sm hover:bg-gray-50 transition-colors shadow-sm">
                  Close Detail
               </button>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}

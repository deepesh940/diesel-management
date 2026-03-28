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
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const totalPages = Math.ceil(fuelTransfers.length / itemsPerPage);
  const paginatedTransfers = fuelTransfers.slice(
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
              className="bg-white rounded-md shadow-[0_2px_8px_-2px_rgba(0,0,0,0.05)] border border-gray-100 flex flex-col p-4 hover:shadow-md transition-shadow cursor-pointer relative"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex flex-col">
                  <h3 className="text-brand-blue font-semibold text-[13px] leading-tight pr-4 uppercase truncate">{transfer.transferType}</h3>
                  <span className="text-[10px] text-gray-400 font-bold tracking-tight">#{transfer.referenceNumber || 'NO-REF'}</span>
                </div>
                <span className={`text-white text-[9px] font-bold px-2 py-1 rounded-sm uppercase tracking-wider bg-green-500`}>
                  {transfer.status || 'COMPLETED'}
                </span>
              </div>
              
              <div className="flex flex-col space-y-2.5 mb-4 flex-1">
                 <div className="flex justify-between items-center text-[12px]">
                   <span className="text-gray-400 font-medium">From</span>
                   <span className="text-gray-900 font-semibold truncate w-1/2 text-right">{transfer.vendor || transfer.sourceDepot || 'N/A'}</span>
                 </div>
                 <div className="flex justify-between items-center text-[12px]">
                   <span className="text-gray-400 font-medium">To</span>
                   <span className="text-gray-900 font-semibold truncate w-1/2 text-right">{transfer.destinationDepot || transfer.machineId || 'N/A'}</span>
                 </div>
                 <div className="flex justify-between items-center text-[12px]">
                   <span className="text-gray-400 font-medium">Qty (L)</span>
                   <span className="text-brand-blue font-bold truncate text-right">{transfer.fuelQuantity} L</span>
                 </div>
              </div>

              <div className="bg-[#f8f9fa] rounded p-3 space-y-2 mt-auto mb-3">
                <div className="flex items-center text-[11px] text-gray-800 font-medium">
                  <MapPin className="w-3.5 h-3.5 mr-2 text-gray-400 stroke-[2] shrink-0" />
                  <span className="truncate">{transfer.siteLocation || 'Global'}</span>
                </div>
                <div className="flex items-center text-[11px] text-gray-800 font-medium">
                  <Calendar className="w-3.5 h-3.5 mr-2 text-gray-400 stroke-[2] shrink-0" />
                  <span>{transfer.date} {transfer.time}</span>
                </div>
              </div>

              <button 
                onClick={(e) => { e.stopPropagation(); setSelectedTransfer(transfer); }}
                className="w-full py-2 bg-brand-blue/5 text-brand-blue hover:bg-brand-blue hover:text-white border border-brand-blue/10 rounded-md text-[13px] font-semibold transition-colors flex justify-center items-center shrink-0"
              >
                View Summary
              </button>
            </div>
          ))
        )}
      </div>
      
      {/* Right side floating filter button */}
      <div className="fixed right-0 top-32 bg-brand-blue text-white w-9 h-9 flex items-center justify-center rounded-l-md cursor-pointer hover:bg-blue-700 shadow-md z-40">
        <SlidersHorizontal className="w-[18px] h-[18px]" strokeWidth={2} />
      </div>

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

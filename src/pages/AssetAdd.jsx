import React from 'react';
import { ChevronDown } from 'lucide-react';

export default function AssetAdd() {
  return (
    <div className="w-full max-w-7xl mx-auto space-y-6 pb-20">
      <div className="flex flex-col mb-6">
        <span className="text-sm font-medium text-brand-blue mb-1">Asset</span>
        <h1 className="text-xl font-bold text-gray-900">Add</h1>
      </div>

      <div className="bg-white rounded-lg p-8 shadow-sm border border-gray-100">
        <form className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
          
          {/* Left Column */}
          <div className="space-y-6 flex flex-col">
            <div className="flex flex-col space-y-2">
              <label className="text-sm font-medium text-gray-700">Asset Name <span className="text-red-500">*</span></label>
              <input type="text" placeholder="Please enter asset name" className="w-full border border-blue-400 rounded-md p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-100" />
            </div>

            <div className="flex flex-col space-y-2">
              <label className="text-sm font-medium text-gray-700">Asset Code <span className="text-red-500">*</span></label>
              <input type="text" placeholder="Please enter asset code" className="w-full border border-gray-200 rounded-md p-2.5 text-sm outline-none focus:border-blue-400" />
            </div>

            <div className="flex flex-col space-y-2">
              <label className="text-sm font-medium text-gray-700">Location <span className="text-red-500">*</span></label>
              <div className="relative">
                <select className="w-full border border-gray-200 rounded-md p-2.5 text-sm appearance-none outline-none focus:border-blue-400 text-gray-500">
                  <option>Please Select Location</option>
                </select>
                <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-3 pointer-events-none" />
              </div>
            </div>

            <div className="flex flex-col space-y-2">
              <label className="text-sm font-medium text-gray-700">Tags</label>
              <input type="text" placeholder="Please enter tags" className="w-full border border-gray-200 rounded-md p-2.5 text-sm outline-none focus:border-blue-400" />
            </div>

            <div className="flex flex-col space-y-2">
              <label className="text-sm font-medium text-gray-700">Manufacturer</label>
              <input type="text" placeholder="Please enter manufacturer" className="w-full border border-gray-200 rounded-md p-2.5 text-sm outline-none focus:border-blue-400" />
            </div>

            <div className="flex flex-col space-y-2">
              <label className="text-sm font-medium text-gray-700">Make Year</label>
              <input type="text" placeholder="Please enter make year" className="w-full border border-gray-200 rounded-md p-2.5 text-sm outline-none focus:border-blue-400" />
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6 flex flex-col">
            <div className="flex flex-col space-y-2">
              <label className="text-sm font-medium text-gray-700">Parent Asset</label>
              <div className="relative">
                <select className="w-full border border-gray-200 rounded-md p-2.5 text-sm appearance-none outline-none focus:border-blue-400 text-gray-500">
                  <option>Please select parent asset</option>
                </select>
                <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-3 pointer-events-none" />
              </div>
            </div>

            <div className="flex flex-col space-y-2">
              <label className="text-sm font-medium text-gray-700">Asset Class <span className="text-red-500">*</span></label>
              <div className="relative">
                <select className="w-full border border-gray-200 rounded-md p-2.5 text-sm appearance-none outline-none focus:border-blue-400 text-gray-500">
                  <option>Please select asset class</option>
                </select>
                <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-3 pointer-events-none" />
              </div>
            </div>

            <div className="flex flex-col space-y-2">
              <label className="text-sm font-medium text-gray-700">Owner Name <span className="text-red-500">*</span></label>
              <div className="flex space-x-3">
                <input type="text" className="flex-1 border border-gray-200 rounded-md p-2.5 text-sm outline-none focus:border-blue-400" />
                <button type="button" className="px-6 py-2 bg-brand-blue text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors whitespace-nowrap">
                  Add Customer
                </button>
              </div>
            </div>

            <div className="flex flex-col space-y-2">
              <label className="text-sm font-medium text-gray-700">Model</label>
              <input type="text" placeholder="Please enter model" className="w-full border border-gray-200 rounded-md p-2.5 text-sm outline-none focus:border-blue-400" />
            </div>

            <div className="flex flex-col space-y-2">
              <label className="text-sm font-medium text-gray-700">Serial Number</label>
              <input type="text" placeholder="Please enter serial number" className="w-full border border-gray-200 rounded-md p-2.5 text-sm outline-none focus:border-blue-400" />
            </div>
          </div>

        </form>
      </div>
      
      {/* Floating Action Button (bottom right corner in screenshots) */}
      <div className="fixed right-0 bottom-0 bg-brand-blue text-white p-3 rounded-tl-md cursor-pointer hover:bg-blue-700 shadow-md">
        <span className="text-xl font-bold">+</span>
      </div>
    </div>
  );
}

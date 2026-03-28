import React, { useState } from 'react';
import { MapPin, Calendar, SlidersHorizontal, LayoutGrid, List as ListIcon, Table2 } from 'lucide-react';

const assets = [
  {
    name: 'Freightliner tanker truck',
    status: 'Active',
    code: 'FREIGHTLINER_TANKER_T...',
    parent: 'N/A',
    count: 0,
    location: 'Victoria Island',
    date: '03/07/2024 01:32 PM'
  },
  {
    name: 'SCANIA P410 8X4 EURO 6',
    status: 'Active',
    code: 'SCANIA_P410_8X4_EURO_6',
    parent: 'N/A',
    count: 0,
    location: 'Victoria Island',
    date: '03/07/2024 01:20 PM'
  },
  {
    name: 'DAF CF400 EURO 6 , 8X4',
    status: 'Active',
    code: 'DAF_CF400_EURO_6_8X4',
    parent: 'N/A',
    count: 0,
    location: 'Victoria Island',
    date: '03/07/2024 12:35 PM'
  },
  {
    name: 'MERCEDES AROCS 3236 8X4',
    status: 'Active',
    code: 'MERCEDES_AROCS_3236...',
    parent: 'N/A',
    count: 0,
    location: 'Victoria Island',
    date: '03/07/2024 12:31 PM'
  },
  {
    name: 'Mercedes-Benz trucks 979',
    status: 'Active',
    code: 'MERCEDES_BENZ_TRUCK...',
    parent: 'N/A',
    count: 2,
    location: 'Victoria Island',
    date: '03/07/2024 12:27 PM'
  },
  {
    name: 'Tata Yodha Pickup',
    status: 'Active',
    code: 'TATA_YODHA_PICKUP',
    parent: 'N/A',
    count: 4,
    location: 'Victoria Island',
    date: '03/07/2024 12:19 PM'
  },
  {
    name: 'BMW X4',
    status: 'Active',
    code: 'BMW_X4',
    parent: 'N/A',
    count: 0,
    location: 'Victoria Island',
    date: '02/07/2024 04:33 PM'
  }
];

export default function AssetListing() {
  const [viewMode, setViewMode] = useState('card'); // 'card' | 'list' | 'table'

  return (
    <div className="w-full max-w-7xl mx-auto space-y-4 relative pb-16">
      
      <div className="flex justify-between items-end mb-4">
        <div className="flex flex-col mb-4">
          <span className="text-sm font-medium text-brand-blue mb-1">Asset</span>
          <h1 className="text-xl font-bold text-gray-900">Listing</h1>
        </div>
        
        {/* View Toggles */}
        <div className="flex items-center space-x-1 bg-white border border-gray-200 rounded-md p-1 shadow-sm mb-4">
          <button 
            onClick={() => setViewMode('card')} 
            className={`p-1.5 rounded-md transition-colors ${viewMode === 'card' ? 'bg-blue-50 text-brand-blue' : 'text-gray-400 hover:text-gray-600'}`}
            title="Card View"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button 
            onClick={() => setViewMode('list')} 
            className={`p-1.5 rounded-md transition-colors ${viewMode === 'list' ? 'bg-blue-50 text-brand-blue' : 'text-gray-400 hover:text-gray-600'}`}
            title="List View"
          >
            <ListIcon className="w-4 h-4" />
          </button>
          <button 
            onClick={() => setViewMode('table')} 
            className={`p-1.5 rounded-md transition-colors ${viewMode === 'table' ? 'bg-blue-50 text-brand-blue' : 'text-gray-400 hover:text-gray-600'}`}
            title="Table View"
          >
            <Table2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {viewMode === 'card' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {assets.map((asset, i) => (
            <div key={i} className="bg-white rounded-lg border border-gray-200 shadow-sm flex flex-col p-5 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-brand-blue font-medium text-[15px] leading-tight pr-4">{asset.name}</h3>
                <span className="bg-green-600 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wide">
                  {asset.status}
                </span>
              </div>
              
              <div className="flex flex-col space-y-3 mb-6 flex-1">
                 <div className="flex justify-between items-center text-sm">
                   <span className="text-gray-500">Asset Code</span>
                   <span className="text-gray-900 font-medium truncate w-1/2 text-right" title={asset.code}>{asset.code}</span>
                 </div>
                 <div className="flex justify-between items-center text-sm">
                   <span className="text-gray-500">Parent Asset</span>
                   <span className="text-red-500 font-medium">{asset.parent}</span>
                 </div>
                 <div className="flex justify-between items-center text-sm">
                   <span className="text-gray-500">Work Order Count</span>
                   <span className="text-gray-900 font-medium">{asset.count}</span>
                 </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-3 space-y-2">
                <div className="flex items-center text-sm text-gray-600">
                  <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                  {asset.location}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                  {asset.date}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {viewMode === 'list' && (
        <div className="flex flex-col space-y-3">
          {assets.map((asset, i) => (
            <div key={i} className="bg-white rounded-lg border border-gray-200 shadow-sm flex items-center p-4 hover:shadow-md transition-shadow">
              <div className="flex-1 grid grid-cols-1 md:grid-cols-6 gap-4 items-center">
                <div className="flex flex-col md:col-span-2">
                  <h3 className="text-brand-blue font-medium text-[15px] leading-tight">{asset.name}</h3>
                  <span className="text-xs text-gray-500">{asset.code}</span>
                </div>
                <div className="flex justify-center">
                  <span className="bg-green-600 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wide">
                    {asset.status}
                  </span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-xs text-gray-400">Work Orders</span>
                  <span className="text-sm font-medium text-gray-900">{asset.count}</span>
                </div>
                <div className="flex flex-col text-sm text-gray-600 space-y-1 md:col-span-2 items-end">
                  <span className="flex items-center"><MapPin className="w-4 h-4 mr-2 text-gray-400" /> {asset.location}</span>
                  <span className="flex items-center"><Calendar className="w-4 h-4 mr-2 text-gray-400" /> {asset.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {viewMode === 'table' && (
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden mb-4">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-600">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 font-medium text-gray-900">Asset Name</th>
                  <th className="px-6 py-3 font-medium text-gray-900">Asset Code</th>
                  <th className="px-6 py-3 font-medium text-gray-900">Status</th>
                  <th className="px-6 py-3 font-medium text-gray-900">Parent</th>
                  <th className="px-6 py-3 font-medium text-gray-900" align="center">Work Orders</th>
                  <th className="px-6 py-3 font-medium text-gray-900">Location</th>
                  <th className="px-6 py-3 font-medium text-gray-900">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {assets.map((asset, i) => (
                  <tr key={i} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-brand-blue break-words max-w-[200px]">{asset.name}</td>
                    <td className="px-6 py-4 text-gray-500 truncate max-w-[150px]" title={asset.code}>{asset.code}</td>
                    <td className="px-6 py-4">
                      <span className="bg-green-600 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wide">
                        {asset.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-red-500 font-medium">{asset.parent}</td>
                    <td className="px-6 py-4 font-medium text-gray-900 text-center">{asset.count}</td>
                    <td className="px-6 py-4 text-gray-500 whitespace-nowrap">
                      <div className="flex items-center"><MapPin className="w-4 h-4 mr-1 text-gray-400" />{asset.location}</div>
                    </td>
                    <td className="px-6 py-4 text-gray-500 whitespace-nowrap">
                      <div className="flex items-center"><Calendar className="w-4 h-4 mr-1 text-gray-400" />{asset.date}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      
      {/* Right side floating filter button */}
      <div className="fixed right-0 top-1/2 -mt-4 bg-brand-blue text-white p-2 rounded-l-md cursor-pointer hover:bg-blue-700 shadow-md">
        <SlidersHorizontal className="w-5 h-5" />
      </div>

      {/* Pagination Footer */}
      <div className="flex items-center justify-between pt-6 mt-4">
        <div className="text-sm font-medium text-gray-700">
          View 1 - 7 of 7
        </div>
        <div className="flex items-center space-x-2">
          <button className="w-8 h-8 flex items-center justify-center rounded bg-gray-100 text-gray-400 cursor-not-allowed">
            &lt;
          </button>
          <button className="w-8 h-8 flex items-center justify-center rounded bg-brand-blue text-white font-medium">
            1
          </button>
          <button className="w-8 h-8 flex items-center justify-center rounded bg-gray-100 text-gray-400 cursor-not-allowed">
            &gt;
          </button>
          <div className="ml-4 flex items-center border border-gray-300 rounded px-2 py-1 bg-white">
            <span className="mr-2 text-sm">20</span>
            <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
          </div>
        </div>
      </div>
    </div>
  );
}

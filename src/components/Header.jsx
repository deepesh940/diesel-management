import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Bell, Menu, Plus, LayoutGrid, ChevronDown } from 'lucide-react';

export default function Header({ toggleSidebar }) {
  const location = useLocation();
  const isAssetsListing = location.pathname === '/assets';

  return (
    <header className="bg-white border-b h-16 flex items-center justify-between px-6 z-10 sticky top-0 shadow-sm">
      <div className="flex items-center">
        {/* Logo */}
        <div className="flex items-center">
           <img src="/logo.png" alt="Rockeye Logo" className="w-9 h-9 mr-3 object-contain" />
           <div className="flex flex-col pr-6">
             <span className="text-[11px] font-medium text-gray-500 tracking-wider uppercase leading-none mb-0.5">ROCKEYE</span>
             <span className="text-lg font-bold tracking-tight text-gray-900 leading-none">Diesel Management</span>
           </div>
        </div>
      </div>
      
      <div className="flex items-center space-x-4">
        {isAssetsListing && (
          <Link 
            to="/assets/add"
            className="flex items-center px-4 py-2 bg-brand-blue text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Asset
          </Link>
        )}
        
        {/* Right Actions */}
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-3 text-gray-500">
            <button className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
              <LayoutGrid className="w-[18px] h-[18px]" />
            </button>
            <button className="p-1 hover:bg-gray-100 rounded-lg transition-colors relative">
              <Bell className="w-[18px] h-[18px]" />
            </button>
          </div>

          {/* User Profile */}
          <div className="flex items-center cursor-pointer hover:bg-gray-50 p-1.5 rounded-md transition-colors">
            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-[11px] font-medium text-gray-500 mr-2 border border-gray-200">
              AL
            </div>
            <div className="flex flex-col mr-1.5 hidden sm:flex">
              <span className="text-[13px] font-medium text-gray-800 leading-tight">Alexander</span>
              <span className="text-[11px] text-gray-500 mt-0.5">Company Admin</span>
            </div>
            <ChevronDown className="w-[14px] h-[14px] text-gray-400" />
          </div>

          <div className="h-6 w-px bg-gray-200"></div>

          {/* Menu Button */}
          <button 
            onClick={toggleSidebar}
            className="flex items-center text-gray-700 hover:text-gray-900 transition-colors"
          >
            <Menu className="w-5 h-5 mr-1.5" strokeWidth={1.5} />
            <span className="text-sm font-medium">Menu</span>
          </button>
        </div>
      </div>
    </header>
  );
}

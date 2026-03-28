import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, LayoutDashboard, ClipboardList, Wrench, Truck } from 'lucide-react';
import clsx from 'clsx';

const navItems = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
  { name: 'Operational Log', icon: ClipboardList, path: '/operational-logs' },
  { name: 'Diesel Log', icon: Wrench, path: '/diesel-logs' },
  { name: 'Fuel Transfer', icon: Truck, path: '/fuel-transfers' },
];

export default function Sidebar({ onOpenDiesel, onOpenOperational, onOpenFuelTransfer, isOpen = true }) {
  if (!isOpen) return null;

  return (
    <div className="w-64 bg-white border-r border-gray-200 min-h-[calc(100vh-64px)] flex flex-col pt-4 hidden md:flex">
      <nav className="flex-1 px-3 space-y-1">
        {navItems.map((item) => {
          const commonClasses = "w-full flex items-center px-3 py-2.5 text-sm font-medium rounded-lg group transition-colors";
          
          if (item.action) {
            return (
              <button
                key={item.name}
                onClick={item.action === 'diesel' ? onOpenDiesel : onOpenOperational}
                className={clsx(commonClasses, "text-gray-700 hover:bg-gray-50")}
              >
                <item.icon className="mr-3 h-[18px] w-[18px] flex-shrink-0 text-gray-500 group-hover:text-brand-blue transition-colors" aria-hidden="true" />
                {item.name}
              </button>
            );
          }

          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                clsx(
                  commonClasses,
                  isActive
                    ? 'text-brand-blue bg-blue-50/50'
                    : 'text-gray-700 hover:bg-gray-50'
                )
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon
                    className={clsx(
                      'mr-3 h-[18px] w-[18px] flex-shrink-0 transition-colors',
                      isActive ? 'text-brand-blue' : 'text-gray-500'
                    )}
                    aria-hidden="true"
                  />
                  {item.name}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}

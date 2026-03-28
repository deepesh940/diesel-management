import React from 'react';
import { RefreshCw, Calendar, Plus, Clock, Activity, Droplet, DollarSign, Database, Fuel } from 'lucide-react';
import { useOutletContext } from 'react-router-dom';
import { useLogContext } from '../context/LogContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

// Mock Data for Charts (matching user provided screenshots)
const siteWiseData = [
  { name: 'Petaling Jaya', Daily: 450, Weekly: 3100 },
  { name: 'Rawang', Daily: 380, Weekly: 2800 },
  { name: 'Shah Alam', Daily: 500, Weekly: 3800 },
  { name: 'Klang', Daily: 300, Weekly: 2300 },
];

const predictionData = [
  { name: 'Week 1', actual: 4200, predicted: 4000 },
  { name: 'Week 2', actual: 3800, predicted: 4100 },
  { name: 'Week 3', actual: 4500, predicted: 4200 },
  { name: 'Week 4', actual: 4100, predicted: 4300 },
  { name: 'Next Week', actual: null, predicted: 4400 },
];

const assetWiseData = [
  { name: 'Petaling Jaya', value: 12500 },
  { name: 'Rawang', value: 11000 },
  { name: 'Shah Alam', value: 15500 },
  { name: 'Klang', value: 9800 },
];

const topConsumers = [
  { title: 'EX-102 • Excavator', location: 'Shah Alam', volume: '1250 L', period: 'THIS MONTH' },
  { title: 'DM-503 • Dump Truck', location: 'Petaling Jaya', volume: '980 L', period: 'THIS MONTH' },
  { title: 'CR-401 • Crane', location: 'Rawang', volume: '850 L', period: 'THIS MONTH' },
];

const tankData = [
  { id: 'T1', name: 'Main Site', height: '155.68', volume: 3500.00, capacity: 45000, percentage: 50 },
  { id: 'T2', name: 'Site A', height: '140.11', volume: 3500.00, capacity: 50000, percentage: 20 },
  { id: 'T3', name: 'Site B', height: '806.24', volume: 18126.00, capacity: 45000, percentage: 40 },
];

const fuelLogsMock = [
  { title: 'Ford F-150', date: '15-02-2024', cost: 'RM 82', details: '55L • 15800 mi' },
  { title: 'Mercedes Sprinter', date: '10-02-2024', cost: 'RM 120', details: '80L • 45000 mi' },
  { title: 'Ford F-150', date: '01-02-2024', cost: 'RM 90', details: '60L • 15200 mi' },
];

const TankCard = ({ name, id, height, volume, capacity, percentage }) => {
  return (
    <div className="bg-white rounded-lg border border-gray-100 shadow-sm p-5 flex flex-col items-center">
      <div className="w-full flex justify-between items-center mb-6">
        <div className="flex items-center">
          <div className="w-9 h-9 rounded-md bg-[#3b82f6]/10 text-brand-blue flex items-center justify-center mr-3 text-sm font-bold border border-brand-blue/20">
            <Droplet className="w-4 h-4 mr-0.5 fill-brand-blue" /> {id}
          </div>
          <span className="font-bold text-gray-900 text-[17px]">{name}</span>
        </div>
        <button className="text-[11px] font-bold text-red-800 border border-red-200 px-3 py-1.5 rounded-md hover:bg-red-50 transition-colors">View More</button>
      </div>

      <div className="relative w-full h-52 flex items-center justify-center my-2">
        {/* Height indicator */}
        <div className="absolute right-0 top-2 bottom-6 flex flex-col justify-end items-end border-r border-gray-300 pr-1.5 z-0">
          <div className="absolute top-0 right-[-4px] w-2 h-2 border-t-2 border-r-2 border-gray-300 rotate-45"></div>
          <div className="absolute top-0 bottom-0 right-[2px] w-[1px] bg-gray-300"></div>
          <div className="absolute bottom-[-4px] right-[-2px] w-2 h-2 rounded-full bg-gray-400"></div>

          <div className="flex flex-col items-end mr-1 mb-10">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Height</span>
            <span className="text-[12px] font-bold text-gray-900 leading-tight">{height} mm</span>
          </div>
        </div>

        {/* Tank SVG */}
        <svg width="180" height="180" viewBox="0 0 200 200" className="relative z-10">
          <defs>
            <clipPath id={`tank-clip-${id}`}>
              <path d="M 75 10 L 125 10 L 125 35 L 175 35 Q 195 35 195 55 L 195 155 Q 195 175 175 175 L 25 175 Q 5 175 5 155 L 5 55 Q 5 35 25 35 L 75 35 Z" />
            </clipPath>
          </defs>
          {/* Tank Border */}
          <path
            d="M 75 10 L 125 10 L 125 35 L 175 35 Q 195 35 195 55 L 195 155 Q 195 175 175 175 L 25 175 Q 5 175 5 155 L 5 55 Q 5 35 25 35 L 75 35 Z"
            fill="none"
            stroke="#e5e7eb"
            strokeWidth="4"
          />
          {/* Liquid */}
          <rect
            x="0"
            y={175 - (percentage * 1.4)} // Scaled liquid level
            width="200"
            height={percentage * 1.4 + 20}
            fill="#3b82f6"
            clipPath={`url(#tank-clip-${id})`}
            className="transition-all duration-1000 ease-in-out"
          />
          {/* Percentage Text */}
          <text x="100" y="115" textAnchor="middle" className="text-4xl font-bold fill-gray-900 select-none tracking-tight" style={{ fontSize: '32px' }}>{percentage}%</text>
        </svg>
      </div>

      <div className="w-full grid grid-cols-2 mt-4 pt-4 border-t border-gray-50">
        <div className="flex flex-col">
          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">Current Volume</span>
          <span className="text-[15px] font-bold text-gray-900">{volume.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} Ltr</span>
        </div>
        <div className="flex flex-col text-right">
          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">Tank Capacity</span>
          <span className="text-[15px] font-bold text-gray-700">{capacity.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
};

export default function Dashboard() {
  const { setIsDieselOpen, setIsOperationalOpen } = useOutletContext();
  const { operationalLogs, dieselLogs } = useLogContext();

  const totalHours = operationalLogs.reduce((acc, log) => acc + (parseFloat(log.hours || log.totalWorkingHours) || 0), 0);
  const totalProductivity = operationalLogs.reduce((acc, log) => acc + (parseFloat(log.productivity || log.quantityMoved) || 0), 0);
  const totalDieselQty = dieselLogs.reduce((acc, log) => acc + (parseFloat(log.qty || log.fuelQuantity) || 0), 0);
  const totalDieselCost = dieselLogs.reduce((acc, log) => acc + (parseFloat(log.cost) || 0), 0);

  return (
    <div className="w-full px-6 mx-auto space-y-4 pb-12">
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-4 mt-2">
        <div className="flex flex-col">
          <span className="text-[13px] font-medium text-brand-blue mb-0.5">Overview</span>
          <h1 className="text-xl font-bold text-gray-900 leading-none">Management Dashboard</h1>
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm bg-white text-gray-600 min-w-[220px] justify-between shadow-sm">
            <span className="font-medium">27/02/2026 - 28/03/2026</span>
            <Calendar className="w-4 h-4 text-gray-400" />
          </div>
          <button className="p-2 text-gray-500 hover:text-gray-700 bg-white border border-gray-200 rounded-md shadow-sm transition-colors">
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded p-5 border border-gray-100 shadow-sm flex items-center">
          <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center mr-4">
            <Clock className="w-6 h-6 text-brand-blue" />
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-gray-900 leading-none mb-1">{totalHours.toFixed(1)} <span className="text-base text-gray-500 font-medium">h</span></span>
            <span className="text-xs text-gray-500 font-semibold uppercase tracking-wide">Total Op Hours</span>
          </div>
        </div>

        <div className="bg-white rounded p-5 border border-gray-100 shadow-sm flex items-center">
          <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center mr-4">
            <Activity className="w-6 h-6 text-[#00b050]" />
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-gray-900 leading-none mb-1">{totalProductivity} <span className="text-base text-gray-500 font-medium">h</span></span>
            <span className="text-xs text-gray-500 font-semibold uppercase tracking-wide">Total Machine Ideal hour</span>
          </div>
        </div>

        <div className="bg-white rounded p-5 border border-gray-100 shadow-sm flex items-center">
          <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center mr-4">
            <Droplet className="w-6 h-6 text-orange-500 fill-orange-100" />
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-gray-900 leading-none mb-1">{totalDieselQty.toFixed(1)} <span className="text-base text-gray-500 font-medium">L</span></span>
            <span className="text-xs text-gray-500 font-semibold uppercase tracking-wide">Diesel Consumed</span>
          </div>
        </div>

        <div className="bg-white rounded p-5 border border-gray-100 shadow-sm flex items-center">
          <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center mr-4">
            <DollarSign className="w-6 h-6 text-red-500" />
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-gray-900 leading-none mb-1"><span className="text-lg">$</span>{totalDieselCost.toFixed(2)}</span>
            <span className="text-xs text-gray-500 font-semibold uppercase tracking-wide">Total Fuel Cost</span>
          </div>
        </div>
      </div>

      {/* Tank Volume Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        {tankData.map(tank => <TankCard key={tank.id} {...tank} />)}
      </div>

      {/* Row 1: Predictions & Consumption Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Predictions Line Chart */}
        <div className="bg-white rounded-lg border border-gray-100 shadow-sm p-6 relative min-h-[380px] flex flex-col">
          <h3 className="text-lg font-bold text-gray-900 leading-none mb-1">Predictions</h3>
          <p className="text-sm text-gray-500 mb-6 font-medium">Predicted Need vs Actual Usage</p>

          <div className="flex-1 w-full relative -ml-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={predictionData} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#888', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#888', fontSize: 12 }} tickCount={5} dx={-10} domain={[0, 6000]} />
                <RechartsTooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                <Legend iconType="circle" wrapperStyle={{ bottom: -10 }} />
                <Line type="monotone" dataKey="actual" name="Actual Usage" stroke="#3b82f6" strokeWidth={2.5} dot={{ r: 5, strokeWidth: 2, fill: '#fff' }} activeDot={{ r: 7 }} />
                <Line type="monotone" dataKey="predicted" name="Predicted Need" stroke="#f59e0b" strokeWidth={2.5} strokeDasharray="5 5" dot={{ r: 5, strokeWidth: 2, fill: '#fff' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Consumption Analysis Site-wise */}
        <div className="bg-white rounded-lg border border-gray-100 shadow-sm p-6 relative min-h-[380px] flex flex-col">
          <h3 className="text-lg font-bold text-gray-900 leading-none mb-1">Consumption Analysis</h3>
          <p className="text-sm text-gray-500 mb-6 font-medium">Site-wise</p>

          <div className="flex-1 w-full relative -ml-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={siteWiseData} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#888', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#888', fontSize: 12 }} tickCount={5} dx={-10} />
                <RechartsTooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                <Legend iconType="square" wrapperStyle={{ bottom: -10 }} />
                <Bar dataKey="Daily" fill="#3b82f6" radius={[4, 4, 0, 0]} maxBarSize={40} />
                <Bar dataKey="Weekly" fill="#10b981" radius={[4, 4, 0, 0]} maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Row 2: Top Consumers & Asset-wise Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
        {/* Top Consumers List */}
        <div className="bg-white rounded-lg border border-gray-100 shadow-sm p-6 relative">
          <h3 className="text-[15px] font-bold text-gray-900 mb-6">Operator wise consumption</h3>
          <div className="space-y-4">
            {topConsumers.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-gray-50/70 hover:bg-gray-50 rounded-xl border border-gray-100 transition-colors">
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center mr-4 shadow-sm">
                    <Database className="w-5 h-5 text-gray-400" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[14px] font-bold text-gray-900">{item.title}</span>
                    <span className="text-[12px] font-medium text-gray-500 mt-0.5">{item.location}</span>
                  </div>
                </div>
                <div className="flex flex-col text-right">
                  <span className="text-[15px] font-bold text-gray-900">{item.volume}</span>
                  <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mt-0.5">{item.period}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Consumption Analysis Asset-wise */}
        <div className="bg-white rounded-lg border border-gray-100 shadow-sm p-6 relative min-h-[300px] flex flex-col">
          <h3 className="text-[15px] font-bold text-gray-900 mb-6">Asset Wise Consumption</h3>

          <div className="flex-1 w-full relative -ml-8 mt-2">
            <ResponsiveContainer width="100%" height={240}>
              <BarChart layout="vertical" data={assetWiseData} margin={{ top: 5, right: 30, left: 10, bottom: 5 }} barSize={34}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f0f0f0" />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: '#888', fontSize: 11 }} dy={5} tickCount={5} domain={[0, 16000]} />
                <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#666', fontSize: 11 }} dx={-10} />
                <RechartsTooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                <Bar dataKey="value" fill="#8b5cf6" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Row 3: Fuel Logs */}
      <div className="bg-white rounded-lg border border-gray-100 shadow-sm p-6 relative mt-4">
        <h3 className="text-[15px] font-bold text-gray-900 mb-6">Fuel Logs</h3>
        <div className="space-y-4">
          {fuelLogsMock.map((log, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 px-5 bg-white rounded-xl border border-gray-100/80 shadow-[0_2px_8px_-2px_rgba(0,0,0,0.05)] hover:shadow-md transition-shadow">
              <div className="flex items-center">
                <div className="w-11 h-11 rounded-full bg-orange-50 flex items-center justify-center mr-5">
                  <Fuel className="w-5 h-5 text-orange-500" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[15px] font-bold text-gray-900 leading-tight">{log.title}</span>
                  <span className="text-[13px] font-medium text-gray-500 mt-1">{log.date}</span>
                </div>
              </div>
              <div className="flex flex-col text-right">
                <span className="text-[15px] font-bold text-gray-900 leading-tight">{log.cost}</span>
                <span className="text-[13px] font-medium text-gray-500 mt-1">{log.details}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

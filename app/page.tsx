'use client';

import { useState } from 'react';
import EmergencySOSModal, { IncidentData } from './components/EmergencySOSModal';
import IncidentCard from './components/IncidentCard';
import FleetStatusPanel from './components/FleetStatusPanel';

const INITIAL_INCIDENTS: IncidentData[] = [
  {
    id: 'INC-90214',
    trainId: 'EXP-8041 (North Express)',
    lineSector: 'North Corridor - Sector 4B',
    type: 'Mechanical Breakdown',
    priority: 'CRITICAL',
    timestamp: '20:14:02',
    location: 'Mile Marker 142.8 near Apex Junction',
    description: 'Main traction motor failure causing sudden loss of braking air pressure. Train immobilized on incline with 340 passengers.',
    status: 'DISPATCHED',
    responderTeam: 'Locomotive Heavy Rescue #01',
    passengersOnboard: 340,
  },
  {
    id: 'INC-90210',
    trainId: 'FREIGHT-302',
    lineSector: 'East Express Line - Mile 88',
    type: 'Track Obstruction',
    priority: 'HIGH',
    timestamp: '19:48:15',
    location: 'Mile Marker 88.2 near Pine Ridge',
    description: 'Fallen timber and debris across dual track rails following heavy wind storm. Automated signal red flag enabled.',
    status: 'EN_ROUTE',
    responderTeam: 'Track Operations Crew #04',
    passengersOnboard: 4,
  },
  {
    id: 'INC-90198',
    trainId: 'METRO-112',
    lineSector: 'South Passenger Mainline',
    type: 'Medical Emergency',
    priority: 'MODERATE',
    timestamp: '19:12:30',
    location: 'Platform 3 - Grand Station Bypass',
    description: 'Passenger suffering acute respiratory distress in Coach 4. Onboard conductor requesting station rapid medic dispatch.',
    status: 'ON_SCENE',
    responderTeam: 'Rapid Medical Railcar #09',
    passengersOnboard: 180,
  },
];

export default function RailwayRescueDashboard() {
  const [incidents, setIncidents] = useState<IncidentData[]>(INITIAL_INCIDENTS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filterPriority, setFilterPriority] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'INCIDENTS' | 'SAFETY_GUIDE' | 'TELEMETRY'>('INCIDENTS');

  // Add Incident handler
  const handleAddIncident = (newIncident: IncidentData) => {
    setIncidents((prev) => [newIncident, ...prev]);
  };

  // Update Status handler
  const handleUpdateStatus = (id: string, newStatus: IncidentData['status']) => {
    setIncidents((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
    );
  };

  // Filtered incidents
  const filteredIncidents = incidents.filter((inc) => {
    const matchesPriority = filterPriority === 'ALL' || inc.priority === filterPriority;
    const matchesSearch =
      inc.trainId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inc.lineSector.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inc.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inc.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesPriority && matchesSearch;
  });

  const criticalCount = incidents.filter((i) => i.priority === 'CRITICAL').length;
  const totalPassengers = incidents.reduce((sum, i) => sum + i.passengersOnboard, 0);

  return (
    <div className="space-y-8 pb-12">
      {/* Hero & Command Control Center Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-gray-900 via-[#131b2e] to-gray-900 border border-red-500/30 p-6 sm:p-10 shadow-2xl shadow-red-950/20">
        {/* Background glow effects */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 -mb-20 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center space-x-2 bg-red-500/10 border border-red-500/40 px-3 py-1 rounded-full text-xs font-mono text-red-400">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
              <span className="font-bold">24/7 TRACKSIDE RESCUE DISPATCH ONLINE</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-none">
              Railway Breakdown & <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-red-400 via-rose-500 to-amber-400">
                Emergency Response System
              </span>
            </h1>

            <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-normal">
              Instant incident dispatch, locomotive recovery telemetry, trackside obstruction alerts, and onboard passenger medical management for national rail networks.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white font-extrabold text-sm shadow-xl shadow-red-950/60 border border-red-400/40 flex items-center space-x-3 transition-all hover:scale-105 active:scale-95 group"
              >
                <div className="p-1 rounded bg-red-900/50 group-hover:bg-red-800/80">
                  <svg className="w-5 h-5 text-white animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <span>TRIGGER TRACKSIDE SOS EMERGENCY</span>
              </button>

              <a
                href="#live-incidents"
                onClick={() => setActiveTab('INCIDENTS')}
                className="px-6 py-3.5 rounded-xl bg-gray-800/80 hover:bg-gray-700/80 border border-gray-700 text-gray-200 font-bold text-sm flex items-center space-x-2 transition-all"
              >
                <span>View Live Incidents ({incidents.length})</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </a>
            </div>
          </div>

          {/* Real-time telemetry summary widget */}
          <div className="grid grid-cols-2 gap-3 min-w-[280px]">
            <div className="bg-gray-950/80 border border-red-500/30 p-4 rounded-2xl space-y-1">
              <span className="text-[11px] font-mono text-gray-400 block">CRITICAL INCIDENTS</span>
              <span className="text-3xl font-black text-red-500 font-mono">{criticalCount}</span>
              <span className="text-[10px] text-red-400 font-mono block">Requires Urgent Dispatch</span>
            </div>

            <div className="bg-gray-950/80 border border-amber-500/30 p-4 rounded-2xl space-y-1">
              <span className="text-[11px] font-mono text-gray-400 block">TOTAL INCIDENTS</span>
              <span className="text-3xl font-black text-amber-400 font-mono">{incidents.length}</span>
              <span className="text-[10px] text-amber-300 font-mono block">Active Telemetry Logs</span>
            </div>

            <div className="bg-gray-950/80 border border-emerald-500/30 p-4 rounded-2xl space-y-1 col-span-2">
              <span className="text-[11px] font-mono text-gray-400 block">PASSENGERS PROTECTED</span>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-black text-emerald-400 font-mono">{totalPassengers.toLocaleString()}</span>
                <span className="text-[10px] font-mono bg-emerald-950 text-emerald-400 border border-emerald-800 px-2 py-0.5 rounded">
                  MONITORED
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation Tabs & Emergency Quick Filters */}
      <div id="live-incidents" className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-b border-gray-800 pb-4">
        {/* Main Section Tabs */}
        <div className="flex items-center space-x-2 bg-gray-900 p-1.5 rounded-xl border border-gray-800">
          <button
            onClick={() => setActiveTab('INCIDENTS')}
            className={`px-4 py-2 text-xs font-bold font-mono rounded-lg transition-all ${
              activeTab === 'INCIDENTS'
                ? 'bg-red-600 text-white shadow-md'
                : 'text-gray-400 hover:text-white hover:bg-gray-800'
            }`}
          >
            ACTIVE INCIDENTS ({incidents.length})
          </button>
          <button
            onClick={() => setActiveTab('SAFETY_GUIDE')}
            className={`px-4 py-2 text-xs font-bold font-mono rounded-lg transition-all ${
              activeTab === 'SAFETY_GUIDE'
                ? 'bg-red-600 text-white shadow-md'
                : 'text-gray-400 hover:text-white hover:bg-gray-800'
            }`}
          >
            PASSENGER SAFETY PROTOCOLS
          </button>
        </div>

        {/* Priority Filter */}
        {activeTab === 'INCIDENTS' && (
          <div className="flex items-center space-x-2">
            <span className="text-xs font-mono text-gray-400 hidden md:inline">FILTER PRIORITY:</span>
            <div className="flex space-x-1">
              {['ALL', 'CRITICAL', 'HIGH', 'MODERATE'].map((p) => (
                <button
                  key={p}
                  onClick={() => setFilterPriority(p)}
                  className={`px-3 py-1.5 text-xs font-mono font-bold rounded-lg border transition-all ${
                    filterPriority === p
                      ? 'bg-gray-700 text-white border-gray-500'
                      : 'bg-gray-950 text-gray-400 border-gray-800 hover:text-white'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Content Body: Tab Content */}
      {activeTab === 'INCIDENTS' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Incidents Feed (2 Columns on Desktop) */}
          <div className="lg:col-span-2 space-y-4">
            {/* Search Bar */}
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by Train ID, Sector, Incident Type, or Location..."
                className="w-full bg-gray-900 border border-gray-800 focus:border-red-500 rounded-xl px-4 py-3 pl-10 text-sm text-white focus:outline-none focus:ring-1 focus:ring-red-500"
              />
              <svg className="w-5 h-5 text-gray-500 absolute left-3 top-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-3.5 text-xs font-mono text-gray-400 hover:text-white"
                >
                  CLEAR
                </button>
              )}
            </div>

            {/* List of Incidents */}
            {filteredIncidents.length === 0 ? (
              <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-12 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-gray-800 text-gray-400 mx-auto flex items-center justify-center">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-base font-bold text-gray-200">No Incidents Found</h3>
                <p className="text-xs text-gray-400 max-w-sm mx-auto">
                  There are no active emergency alerts matching your current search or priority filter.
                </p>
                <button
                  onClick={() => {
                    setFilterPriority('ALL');
                    setSearchQuery('');
                  }}
                  className="text-xs font-mono text-red-400 hover:underline"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredIncidents.map((incident) => (
                  <IncidentCard
                    key={incident.id}
                    incident={incident}
                    onUpdateStatus={handleUpdateStatus}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Right Sidebar: Rescue Fleet & Sector Telemetry */}
          <div className="space-y-6">
            <FleetStatusPanel />

            {/* Quick Station Hotline Widget */}
            <div className="bg-gradient-to-br from-red-950/60 to-gray-900 border border-red-500/30 rounded-2xl p-5 space-y-3">
              <h4 className="text-xs font-mono font-bold text-red-400 uppercase tracking-wider flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                EMERGENCY DISPATCH DIRECT CONTACTS
              </h4>
              <ul className="text-xs font-mono space-y-2 text-gray-300">
                <li className="flex justify-between border-b border-gray-800 pb-1.5">
                  <span className="text-gray-400">Locomotive Heavy Rescue:</span>
                  <span className="text-white font-bold">1-800-555-RAIL</span>
                </li>
                <li className="flex justify-between border-b border-gray-800 pb-1.5">
                  <span className="text-gray-400">Trackside Medical Team:</span>
                  <span className="text-white font-bold">1-800-555-MED1</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-gray-400">Hazardous Derailment Operations:</span>
                  <span className="text-white font-bold">1-800-555-HAZ0</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      ) : (
        /* Passenger Safety Protocol View */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-4">
            <div className="flex items-center space-x-3 text-red-400">
              <div className="p-2 rounded-xl bg-red-500/10 border border-red-500/30">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-white">Onboard Emergency Braking Procedure</h3>
            </div>
            <ol className="list-decimal list-inside text-xs text-gray-300 space-y-2 leading-relaxed font-mono">
              <li>Pull the red emergency brake lever located at coach vestibules only during immediate safety threats.</li>
              <li>Remain seated with seatbelts fastened if in sleeper compartments.</li>
              <li>Do not attempt to exit onto live electrified tracks until official Railway Rescue units confirm power isolation.</li>
              <li>Acknowledge intercom announcements from conductor telemetry staff.</li>
            </ol>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-4">
            <div className="flex items-center space-x-3 text-amber-400">
              <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/30">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-white">Trackside Evacuation Rules</h3>
            </div>
            <ul className="list-disc list-inside text-xs text-gray-300 space-y-2 leading-relaxed font-mono">
              <li>Follow designated high-visibility glow indicators along ballast shoulder paths.</li>
              <li>Move at least 50 meters away from stalled train cars to avoid line-of-sight hazard from adjacent high-speed express tracks.</li>
              <li>Ensure emergency strobe beacons on rescue vehicles are visible before approaching trackside crew.</li>
            </ul>
          </div>
        </div>
      )}

      {/* SOS Dispatch Modal */}
      <EmergencySOSModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmitIncident={handleAddIncident}
      />
    </div>
  );
}

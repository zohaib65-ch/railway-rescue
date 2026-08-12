'use client';

import { IncidentData } from './EmergencySOSModal';

interface IncidentCardProps {
  incident: IncidentData;
  onUpdateStatus: (id: string, newStatus: IncidentData['status']) => void;
}

export default function IncidentCard({ incident, onUpdateStatus }: IncidentCardProps) {
  const getPriorityStyle = (priority: IncidentData['priority']) => {
    switch (priority) {
      case 'CRITICAL':
        return 'bg-red-500/10 border-red-500/50 text-red-400 shadow-red-950/40';
      case 'HIGH':
        return 'bg-amber-500/10 border-amber-500/50 text-amber-400 shadow-amber-950/40';
      case 'MODERATE':
        return 'bg-blue-500/10 border-blue-500/50 text-blue-400 shadow-blue-950/40';
    }
  };

  const getStatusBadge = (status: IncidentData['status']) => {
    switch (status) {
      case 'DISPATCHED':
        return { label: 'DISPATCHED', color: 'bg-red-500/20 text-red-300 border-red-500/40' };
      case 'EN_ROUTE':
        return { label: 'EN ROUTE', color: 'bg-amber-500/20 text-amber-300 border-amber-500/40' };
      case 'ON_SCENE':
        return { label: 'ON SCENE', color: 'bg-blue-500/20 text-blue-300 border-blue-500/40' };
      case 'INVESTIGATING':
        return { label: 'INVESTIGATING', color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' };
    }
  };

  const statusBadge = getStatusBadge(incident.status);

  return (
    <div className={`relative p-5 rounded-2xl border transition-all hover:scale-[1.01] ${getPriorityStyle(incident.priority)} bg-gray-900/90 backdrop-blur-md space-y-4`}>
      {/* Card Top Row */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-gray-950 border border-gray-800 font-mono text-xs text-gray-300">
            <span className="text-gray-500 block text-[10px]">ID</span>
            {incident.id}
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-mono font-bold text-white text-base">{incident.trainId}</span>
              <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded border ${statusBadge.color}`}>
                {statusBadge.label}
              </span>
            </div>
            <p className="text-xs text-gray-400 font-medium">{incident.lineSector}</p>
          </div>
        </div>

        {/* Priority Badge */}
        <span className={`text-[11px] font-mono font-extrabold px-3 py-1 rounded-lg uppercase tracking-wider border ${
          incident.priority === 'CRITICAL' ? 'bg-red-950 text-red-400 border-red-800 animate-pulse' : 'bg-gray-800 text-gray-300 border-gray-700'
        }`}>
          {incident.priority}
        </span>
      </div>

      {/* Category & Description */}
      <div className="bg-gray-950/60 rounded-xl p-3.5 border border-gray-800/80 space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <span className="text-amber-400 font-semibold flex items-center gap-1.5">
            <svg className="w-4 h-4 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {incident.type}
          </span>
          <span className="text-gray-500 font-mono text-[11px]">{incident.timestamp}</span>
        </div>
        <p className="text-xs text-gray-300 leading-relaxed">{incident.description}</p>
      </div>

      {/* Grid Specs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-mono">
        <div className="bg-gray-950/40 p-2.5 rounded-lg border border-gray-800/50">
          <span className="text-gray-500 text-[10px] block">LOCATION</span>
          <span className="text-gray-200 truncate block">{incident.location}</span>
        </div>

        <div className="bg-gray-950/40 p-2.5 rounded-lg border border-gray-800/50">
          <span className="text-gray-500 text-[10px] block">PASSENGERS</span>
          <span className="text-emerald-400 font-bold block">{incident.passengersOnboard} Onboard</span>
        </div>

        <div className="bg-gray-950/40 p-2.5 rounded-lg border border-gray-800/50 col-span-2 sm:col-span-1">
          <span className="text-gray-500 text-[10px] block">ASSIGNED TEAM</span>
          <span className="text-cyan-400 font-semibold truncate block">{incident.responderTeam}</span>
        </div>
      </div>

      {/* Action / Status Switcher */}
      <div className="pt-2 border-t border-gray-800/60 flex items-center justify-between">
        <span className="text-[11px] font-mono text-gray-400">UPDATE TELEMETRY STATE:</span>
        <div className="flex items-center space-x-1.5">
          {(['DISPATCHED', 'EN_ROUTE', 'ON_SCENE', 'INVESTIGATING'] as const).map((st) => (
            <button
              key={st}
              onClick={() => onUpdateStatus(incident.id, st)}
              className={`px-2 py-1 text-[10px] font-mono rounded transition-colors ${
                incident.status === st
                  ? 'bg-gray-700 text-white font-bold border border-gray-500'
                  : 'bg-gray-950 text-gray-400 hover:text-white hover:bg-gray-800'
              }`}
            >
              {st.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

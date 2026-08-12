'use client';

import { useState } from 'react';

export interface IncidentData {
  id: string;
  trainId: string;
  lineSector: string;
  type: 'Mechanical Breakdown' | 'Medical Emergency' | 'Track Obstruction' | 'Signal System Failure' | 'Hazardous Derailment Risk';
  priority: 'CRITICAL' | 'HIGH' | 'MODERATE';
  timestamp: string;
  location: string;
  description: string;
  status: 'DISPATCHED' | 'EN_ROUTE' | 'ON_SCENE' | 'INVESTIGATING';
  responderTeam: string;
  passengersOnboard: number;
}

interface EmergencySOSModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitIncident: (newIncident: IncidentData) => void;
}

export default function EmergencySOSModal({ isOpen, onClose, onSubmitIncident }: EmergencySOSModalProps) {
  const [trainId, setTrainId] = useState('EXP-9042');
  const [lineSector, setLineSector] = useState('North Corridor - Sector 4B');
  const [incidentType, setIncidentType] = useState<IncidentData['type']>('Mechanical Breakdown');
  const [priority, setPriority] = useState<IncidentData['priority']>('CRITICAL');
  const [passengers, setPassengers] = useState(240);
  const [location, setLocation] = useState('Mile Marker 142.8 near Apex Junction');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const newIncident: IncidentData = {
        id: `INC-${Math.floor(100000 + Math.random() * 900000)}`,
        trainId,
        lineSector,
        type: incidentType,
        priority,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        location,
        description: description || 'Automatic high-priority dispatch request via emergency telemetry portal.',
        status: 'DISPATCHED',
        responderTeam: priority === 'CRITICAL' ? 'Heavy Rescue Engine #01 & Rapid Response Medics' : 'Track Operations Crew #04',
        passengersOnboard: passengers,
      };

      onSubmitIncident(newIncident);
      setIsSubmitting(false);
      onClose();
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md transition-opacity">
      <div className="relative w-full max-w-2xl bg-gray-900 border border-red-500/50 rounded-2xl shadow-2xl shadow-red-950/60 overflow-hidden">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-red-950 via-gray-900 to-gray-900 border-b border-red-500/30 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-red-600/30 border border-red-500 flex items-center justify-center text-red-500 animate-pulse">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                EMERGENCY DISPATCH TRIGGER <span className="bg-red-500 text-white text-[10px] uppercase font-black px-2 py-0.5 rounded animate-bounce">SOS</span>
              </h2>
              <p className="text-xs text-red-400 font-mono">Immediate Rescue & Telemetry Notification Protocol</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white p-2 rounded-lg hover:bg-gray-800 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Modal Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Train Identification */}
            <div>
              <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-1">Locomotive / Train ID</label>
              <input
                type="text"
                required
                value={trainId}
                onChange={(e) => setTrainId(e.target.value)}
                className="w-full bg-gray-950 border border-gray-800 focus:border-red-500 rounded-lg px-3 py-2 text-sm text-white font-mono focus:outline-none focus:ring-1 focus:ring-red-500"
                placeholder="e.g. TRAIN-7782"
              />
            </div>

            {/* Line Sector */}
            <div>
              <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-1">Railway Sector / Corridor</label>
              <select
                value={lineSector}
                onChange={(e) => setLineSector(e.target.value)}
                className="w-full bg-gray-950 border border-gray-800 focus:border-red-500 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-red-500"
              >
                <option value="North Corridor - Sector 4B">North Corridor - Sector 4B</option>
                <option value="East Express Line - Mile 88">East Express Line - Mile 88</option>
                <option value="Central Freight Tunnel B">Central Freight Tunnel B</option>
                <option value="South Passenger Mainline">South Passenger Mainline</option>
                <option value="Mountain Bypass Pass #2">Mountain Bypass Pass #2</option>
              </select>
            </div>

            {/* Incident Type */}
            <div>
              <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-1">Emergency Category</label>
              <select
                value={incidentType}
                onChange={(e) => setIncidentType(e.target.value as IncidentData['type'])}
                className="w-full bg-gray-950 border border-gray-800 focus:border-red-500 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-red-500"
              >
                <option value="Mechanical Breakdown">Mechanical Breakdown / Engine Failure</option>
                <option value="Medical Emergency">Medical Emergency Onboard</option>
                <option value="Track Obstruction">Track Obstruction / Debris</option>
                <option value="Signal System Failure">Signal & Automated Control Failure</option>
                <option value="Hazardous Derailment Risk">Derailment / Track Damage Risk</option>
              </select>
            </div>

            {/* Urgency Level */}
            <div>
              <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-1">Urgency Priority</label>
              <div className="grid grid-cols-3 gap-2">
                {(['CRITICAL', 'HIGH', 'MODERATE'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setPriority(lvl)}
                    className={`py-2 text-xs font-bold rounded-lg border transition-all ${
                      priority === lvl
                        ? lvl === 'CRITICAL'
                          ? 'bg-red-600 text-white border-red-400 shadow-md shadow-red-950'
                          : lvl === 'HIGH'
                          ? 'bg-amber-600 text-white border-amber-400'
                          : 'bg-blue-600 text-white border-blue-400'
                        : 'bg-gray-950 text-gray-400 border-gray-800 hover:border-gray-700'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            {/* Estimated Passengers */}
            <div>
              <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-1">Passengers Onboard</label>
              <input
                type="number"
                min="0"
                max="2000"
                value={passengers}
                onChange={(e) => setPassengers(Number(e.target.value))}
                className="w-full bg-gray-950 border border-gray-800 focus:border-red-500 rounded-lg px-3 py-2 text-sm text-white font-mono focus:outline-none focus:ring-1 focus:ring-red-500"
              />
            </div>

            {/* Precise Location */}
            <div>
              <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-1">GPS / Mile Marker Location</label>
              <input
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-gray-950 border border-gray-800 focus:border-red-500 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-red-500"
                placeholder="e.g. Mile Marker 104.5 near River Bridge"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-1">Telemetry Notes & Incident Details</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-gray-950 border border-gray-800 focus:border-red-500 rounded-lg p-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-red-500"
              placeholder="Describe current status, smoke/fire indicators, track conditions, or medical requirements..."
            />
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-end space-x-3 pt-3 border-t border-gray-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-bold text-gray-400 hover:text-white bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
            >
              CANCEL
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2.5 text-xs font-bold text-white bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 rounded-lg shadow-lg shadow-red-950/50 border border-red-400/40 flex items-center space-x-2 disabled:opacity-50 transition-all"
            >
              {isSubmitting ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>TRANSMITTING TELEMETRY...</span>
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span>DISPATCH EMERGENCY RESCUE</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

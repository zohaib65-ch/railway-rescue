'use client';

export default function FleetStatusPanel() {
  const units = [
    { name: 'Locomotive Heavy Rescue #01', status: 'DEPLOYED', location: 'Sector 4B (En Route)', eta: '4 min' },
    { name: 'Rapid Medical Railcar #09', status: 'STANDBY', location: 'Central Hub Station', eta: 'Immediate' },
    { name: 'Track Safety Inspection Unit #04', status: 'ON_SCENE', location: 'Mile Marker 142.8', eta: 'On Site' },
    { name: 'Hazmat & Derailment Squad #02', status: 'STANDBY', location: 'South Depot Base', eta: '6 min' },
  ];

  return (
    <div className="bg-gray-900/80 border border-gray-800 rounded-2xl p-6 backdrop-blur-md space-y-6">
      {/* Panel Header */}
      <div className="flex items-center justify-between border-b border-gray-800 pb-4">
        <div className="flex items-center space-x-3">
          <div className="relative w-8 h-8 rounded-full border border-emerald-500/40 bg-emerald-950/40 flex items-center justify-center">
            <div className="w-4 h-4 border border-emerald-400 border-t-transparent rounded-full animate-radar" />
            <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white font-mono tracking-wide">RESCUE FLEET TELEMETRY</h3>
            <p className="text-[11px] text-gray-400">Live GPS & Fleet Operations Radar</p>
          </div>
        </div>
        <span className="text-[10px] font-mono font-extrabold text-emerald-400 bg-emerald-950/80 border border-emerald-800/60 px-2.5 py-1 rounded">
          98.4% READINESS
        </span>
      </div>

      {/* Fleet Stats Overview */}
      <div className="grid grid-cols-2 gap-3 font-mono text-xs">
        <div className="bg-gray-950/80 p-3 rounded-xl border border-gray-800/80">
          <span className="text-gray-500 text-[10px] block">AVG RESPONSE ETA</span>
          <span className="text-xl font-extrabold text-emerald-400">7.2 MIN</span>
        </div>
        <div className="bg-gray-950/80 p-3 rounded-xl border border-gray-800/80">
          <span className="text-gray-500 text-[10px] block">DEPLOYED UNITS</span>
          <span className="text-xl font-extrabold text-amber-400">2 / 4 ACTIVE</span>
        </div>
      </div>

      {/* Fleet List */}
      <div className="space-y-3">
        <h4 className="text-xs font-mono text-gray-400 uppercase tracking-wider">Active Units Status</h4>
        <div className="space-y-2">
          {units.map((u, i) => (
            <div
              key={i}
              className="flex items-center justify-between p-3 rounded-xl bg-gray-950/60 border border-gray-800/60 text-xs hover:border-gray-700 transition-colors"
            >
              <div className="space-y-0.5">
                <p className="font-semibold text-gray-200">{u.name}</p>
                <p className="text-[11px] text-gray-500 font-mono">{u.location}</p>
              </div>
              <div className="text-right">
                <span
                  className={`inline-block text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
                    u.status === 'DEPLOYED'
                      ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                      : u.status === 'ON_SCENE'
                      ? 'bg-blue-500/20 text-blue-300 border-blue-500/40'
                      : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  }`}
                >
                  {u.status}
                </span>
                <span className="text-[10px] text-gray-400 font-mono block mt-1">ETA: {u.eta}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Track Sector Telemetry Map Preview */}
      <div className="bg-gray-950 rounded-xl p-4 border border-gray-800 relative overflow-hidden space-y-3">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="text-gray-400">SECTOR HEALTH RADAR</span>
          <span className="text-emerald-400 flex items-center gap-1">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-ping" /> SCANNING
          </span>
        </div>
        
        {/* Track Line Visualizer */}
        <div className="relative py-4">
          <div className="h-2 bg-gray-800 rounded-full w-full relative">
            <div className="absolute left-[15%] top-0 h-full w-[40%] bg-gradient-to-r from-emerald-500 via-amber-500 to-red-500 rounded-full opacity-80" />
            <div className="absolute left-[20%] -top-1.5 w-5 h-5 bg-amber-500 border-2 border-white rounded-full animate-pulse cursor-pointer shadow-lg shadow-amber-500/50" title="Sector 2 - Active Caution" />
            <div className="absolute left-[52%] -top-1.5 w-5 h-5 bg-red-500 border-2 border-white rounded-full animate-ping cursor-pointer shadow-lg shadow-red-500/50" title="Sector 4B - Critical Emergency" />
            <div className="absolute left-[85%] -top-1.5 w-5 h-5 bg-emerald-500 border-2 border-white rounded-full cursor-pointer" title="Sector 7 - Clear" />
          </div>
          <div className="flex justify-between text-[10px] text-gray-500 font-mono mt-3">
            <span>SEC 01 (OK)</span>
            <span>SEC 02 (CAUTION)</span>
            <span>SEC 04B (INCIDENT)</span>
            <span>SEC 07 (OK)</span>
          </div>
        </div>
      </div>
    </div>
  );
}

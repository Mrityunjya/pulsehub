// components/AmbulanceTracker.tsx
"use client";
import { useEffect, useState } from "react";
import socket, { Ambulance } from "../utils/websocket";

export default function AmbulanceTracker() {
  const [fleet, setFleet] = useState<Ambulance[]>([]);

  useEffect(() => {
    const handleFleet = (data: Ambulance[]) => setFleet(data);
    socket.on("ambulance-fleet", handleFleet);
    return () => { socket.off("ambulance-fleet", handleFleet); };
  }, []);

  return (
    <div className="bg-slate-900 rounded-[2.5rem] p-8 shadow-2xl border border-slate-800">
      <div className="flex justify-between items-center mb-6 text-white">
        <div>
          <h3 className="text-2xl font-black tracking-tight">Ambulance Fleet</h3>
          <p className="text-slate-400 text-xs font-bold uppercase">Live GPS Dispatch</p>
        </div>
        <div className="bg-slate-800 px-4 py-2 rounded-2xl border border-slate-700">
          <span className="text-emerald-400 font-black text-xl">
            {fleet.filter(a => a.status === 'available').length}
          </span>
          <span className="text-slate-500 text-xs font-bold ml-2">AVAILABLE</span>
        </div>
      </div>

      <div className="relative w-full h-[500px] bg-slate-950 rounded-3xl overflow-hidden border border-slate-800">
        {/* Decorative Grid */}
        <div className="absolute inset-0 opacity-10" 
             style={{ backgroundImage: 'radial-gradient(#6366f1 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

        {fleet.map((amb) => (
          <div
            key={amb.id}
            className="absolute transition-all duration-1000 ease-in-out group"
            style={{ top: `${amb.location.y}%`, left: `${amb.location.x}%` }}
          >
            <div className="relative flex flex-col items-center">
              {/* Dynamic Vehicle Icon */}
              <div 
                className={`w-6 h-6 flex items-center justify-center rounded-lg shadow-lg transition-colors border-2 ${
                  amb.status === 'on-mission' ? 'bg-rose-500 border-rose-300 animate-pulse' : 'bg-emerald-500 border-emerald-300'
                }`}
                style={{ transform: `rotate(${amb.heading}deg)` }}
              >
                <span className="text-[10px] text-white font-black">▲</span>
              </div>

              {/* Live Info Tag */}
              <div className="mt-2 bg-slate-800 text-[10px] font-bold text-white px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-slate-700 shadow-xl">
                {amb.id} • {amb.batteryLevel}% BATT
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
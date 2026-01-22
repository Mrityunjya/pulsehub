"use client";

import { useEffect, useState } from "react";
import socket, { HospitalData, Ambulance } from "../utils/websocket";
import HospitalCard from "./HospitalCard";
import AmbulanceTracker from "./AmbulanceMap";

export default function Dashboard() {
  const [hospitals, setHospitals] = useState<HospitalData[]>([]);
  const [fleet, setFleet] = useState<Ambulance[]>([]);

  useEffect(() => {
    // 1. Handle Hospital Telemetry
    const onHospitalData = (newData: HospitalData) => {
      setHospitals(prev => {
        const others = prev.filter(h => h.hospital_id !== newData.hospital_id);
        return [newData, ...others];
      });
    };

    // 2. Handle Ambulance Fleet Telemetry
    const onFleetData = (newData: Ambulance[]) => {
      setFleet(newData);
    };

    socket.on("hospital-data", onHospitalData);
    socket.on("ambulance-fleet", onFleetData);

    return () => {
      socket.off("hospital-data", onHospitalData);
      socket.off("ambulance-fleet", onFleetData);
    };
  }, []);

  return (
    <main className="max-w-[1700px] mx-auto p-6 lg:p-12 bg-slate-50 min-h-screen space-y-12">
      
      {/* --- Global Header --- */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-sm font-black uppercase tracking-[0.3em] text-indigo-600 mb-2">
            System Intelligence v4.5
          </h1>
          <h2 className="text-5xl font-black tracking-tighter text-slate-900">
            PulseHub <span className="text-slate-400 font-light">Command</span>
          </h2>
        </div>
        
        <div className="flex gap-6">
          <header-stat label="Active Units" value={hospitals.length} />
          <header-stat label="Fleet Size" value={fleet.length} />
          <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-2xl shadow-sm border border-slate-100">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Uplink Active</span>
          </div>
        </div>
      </header>

      {/* --- Section 1: Ambulance Fleet Tracking --- */}
      <section className="animate-in fade-in slide-in-from-top-4 duration-1000">
        <div className="mb-6 flex items-center gap-4">
          <h3 className="text-lg font-bold text-slate-800">Fleet Logistics</h3>
          <div className="h-px flex-1 bg-slate-200" />
        </div>
        {/* We pass the fleet data to a dedicated tracker component */}
        <AmbulanceTracker fleet={fleet} />
      </section>

      {/* --- Section 2: Hospital Unit Monitor --- */}
      <section className="space-y-6">
        <div className="flex items-center gap-4">
          <h3 className="text-lg font-bold text-slate-800">Facility Operations</h3>
          <div className="h-px flex-1 bg-slate-200" />
        </div>
        
        {hospitals.length > 0 ? (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
            {hospitals.map(h => (
              <HospitalCard key={h.hospital_id} data={h} />
            ))}
          </div>
        ) : (
          /* Initial Loading / Empty State */
          <div className="h-[400px] flex flex-col items-center justify-center bg-white rounded-[3rem] border-2 border-dashed border-slate-200">
            <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-4" />
            <p className="text-slate-400 font-bold uppercase text-xs tracking-widest">Synchronizing Clinical Data...</p>
          </div>
        )}
      </section>
    </main>
  );
}

/** * Helper sub-component for header metrics 
 */
function HeaderStat({ label, value }: { label: string; value: number }) {
  return (
    <div className="text-right">
      <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">{label}</p>
      <p className="text-2xl font-black text-slate-900">{value}</p>
    </div>
  );
}
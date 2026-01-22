// components/HospitalCard.tsx
import { HospitalData, Doctor, Operation } from "../utils/websocket";
import HospitalMap from "./HospitalMap";

interface HospitalCardProps {
  data: HospitalData;
}

export default function HospitalCard({ data }: HospitalCardProps) {
  const totalStaff = data.staff.Doctors + data.staff.Nurses;
  const availableDoctors = data.departments.flatMap(d => d.doctors).filter(dr => dr.isAvailable).length;

  return (
    <div className="bg-white rounded-[2.5rem] p-8 shadow-dashboard border border-slate-100 flex flex-col gap-8">
      {/* Header with Total Staff and Dialysis KPI */}
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-2xl font-black tracking-tight text-slate-900">{data.hospital_id}</h3>
          <div className="flex gap-4 mt-1">
             <p className="text-slate-400 text-xs font-bold uppercase">Total Staff: <span className="text-slate-900">{totalStaff}</span></p>
             <p className="text-slate-400 text-xs font-bold uppercase">Dialysis: <span className="text-indigo-600">{data.patients.Dialysis}</span></p>
          </div>
        </div>
        <div className="flex -space-x-2">
          {data.departments.flatMap(d => d.doctors).filter(dr => dr.isAvailable).slice(0, 3).map((dr: Doctor) => (
            <div key={dr.id} className="w-8 h-8 rounded-full border-2 border-white bg-indigo-500 flex items-center justify-center text-[10px] font-bold text-white uppercase" title={dr.name}>
              {dr.name.charAt(4)}
            </div>
          ))}
          <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-400">+{availableDoctors}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Department Readiness List */}
        <div className="space-y-4">
          <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Dept. Availability</h4>
          <div className="grid gap-2">
            {data.departments.map((dept) => {
              const ready = dept.doctors.filter(d => d.isAvailable).length;
              return (
                <div key={dept.name} className="flex justify-between p-3 rounded-2xl bg-slate-50 border border-slate-100">
                  <span className="text-sm font-bold text-slate-700">{dept.name}</span>
                  <span className={`text-xs font-bold ${ready > 0 ? 'text-emerald-500' : 'text-slate-300'}`}>
                    {ready}/{dept.doctors.length} Ready
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Operation Timeline */}
        <div className="space-y-4">
          <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Scheduled Operations</h4>
          <div className="space-y-3">
            {data.operations.map((op: Operation) => (
              <div key={op.id} className="flex items-center gap-4 group">
                <span className="text-xs font-bold text-slate-300 w-10">{op.time}</span>
                <div className="flex-1 p-3 rounded-2xl border border-slate-100 flex justify-between items-center bg-white shadow-sm">
                  <div>
                    <p className="text-sm font-bold text-slate-800">{op.procedure}</p>
                    <p className="text-[9px] text-slate-400 uppercase font-black">{op.room}</p>
                  </div>
                  <div className={`w-2 h-2 rounded-full ${op.status === 'in-progress' ? 'bg-indigo-500 animate-pulse' : 'bg-slate-200'}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <HospitalMap data={data} />
    </div>
  );
}
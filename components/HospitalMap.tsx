// components/HospitalMap.tsx
import { HospitalData } from "../utils/websocket";

export default function HospitalMap({ data }: { data: HospitalData }) {
  return (
    <div className="hospital-map relative h-[300px] overflow-hidden">
      {/* Map Dots */}
      {data.active_patients?.map((patient) => (
        <div
          key={patient.id}
          className={`patient-dot transition-all duration-1000 ease-in-out ${
            patient.status === 'emergency' ? 'patient-dot-emergency' : 'patient-dot-stable'
          }`}
          style={{ 
            top: `${patient.y}%`, 
            left: `${patient.x}%` 
          }}
        >
          <div className="patient-tooltip">
            Patient {patient.label} • {patient.status.toUpperCase()}
          </div>
        </div>
      ))}

      {/* Empty State Overlay */}
      {(!data.active_patients || data.active_patients.length === 0) && (
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="text-slate-400 text-sm italic">Scanning for telemetry...</p>
        </div>
      )}
    </div>
  );
}
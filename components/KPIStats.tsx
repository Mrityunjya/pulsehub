import { HospitalData } from "../utils/websocket";

interface Props {
  data: HospitalData;
}

export default function KPIStats({ data }: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {/* Patients KPI */}
      <div className="bg-indigo-50 text-indigo-700 rounded-xl p-5 flex flex-col items-center justify-center shadow-md">
        <h3 className="text-sm font-semibold uppercase mb-2">Patients</h3>
        <p className="text-2xl font-bold">
          {data.patients.ER + data.patients.ICU + data.patients.Ward + data.patients.Surgery + data.patients.Dialysis}
        </p>
        <div className="text-sm mt-1">
          ER: {data.patients.ER}, ICU: {data.patients.ICU}, Ward: {data.patients.Ward}
        </div>
      </div>

      {/* Staff KPI */}
      <div className="bg-green-50 text-green-700 rounded-xl p-5 flex flex-col items-center justify-center shadow-md">
        <h3 className="text-sm font-semibold uppercase mb-2">Staff</h3>
        <p className="text-2xl font-bold">{data.staff.Doctors + data.staff.Nurses}</p>
        <div className="text-sm mt-1">
          Doctors: {data.staff.Doctors}, Nurses: {data.staff.Nurses}
        </div>
      </div>

      {/* Equipment KPI */}
      <div className="bg-yellow-50 text-yellow-800 rounded-xl p-5 flex flex-col items-center justify-center shadow-md">
        <h3 className="text-sm font-semibold uppercase mb-2">Equipment</h3>
        <p className="text-2xl font-bold">
          {data.equipment.Ventilators + data.equipment.DialysisMachines}
        </p>
        <div className="text-sm mt-1">
          Ventilators: {data.equipment.Ventilators}, Dialysis: {data.equipment.DialysisMachines}
        </div>
      </div>
    </div>
  );
}

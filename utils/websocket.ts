import { EventEmitter } from "events";

// --- Interfaces ---

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  isAvailable: boolean;
}

export interface Operation {
  id: string;
  room: string;
  procedure: string;
  time: string;
  status: 'scheduled' | 'in-progress' | 'completed';
}

export interface Patient {
  id: string;
  status: 'emergency' | 'stable';
  x: number;
  y: number;
  label: string;
}

export interface Ambulance {
  id: string;
  status: 'available' | 'on-mission' | 'returning';
  location: { x: number; y: number };
  heading: number; // Degrees for icon rotation
  crew: string[];
  batteryLevel: number;
}

export interface HospitalData {
  hospital_id: string;
  timestamp: string;
  patients: { ER: number; ICU: number; Ward: number; Surgery: number; Dialysis: number };
  staff: { Doctors: number; Nurses: number };
  equipment: { Ventilators: number; DialysisMachines: number };
  departments: { name: string; doctors: Doctor[] }[];
  operations: Operation[];
  active_patients: Patient[];
  alerts: string[];
}

// --- Simulation Class ---

class MockSocket extends EventEmitter {
  constructor() {
    super();
    this.startSimulation();
    this.startAmbulanceSimulation();
  }

  /**
   * Hospital Telemetry Simulation
   */
  private startSimulation() {
    const ids = ["HOSP-SOUTH-02", "HOSP-NORTH-01"];
    setInterval(() => {
      ids.forEach((id) => {
        const data: HospitalData = {
          hospital_id: id,
          timestamp: new Date().toISOString(),
          patients: { ER: 12, ICU: 5, Ward: 30, Surgery: 2, Dialysis: 8 },
          staff: { Doctors: 15, Nurses: 25 },
          equipment: { Ventilators: 8, DialysisMachines: 12 },
          departments: [
            { name: 'Cardiology', doctors: [{ id: 'd1', name: 'Dr. Smith', specialty: 'Cardiology', isAvailable: Math.random() > 0.4 }] },
            { name: 'Neurology', doctors: [{ id: 'd2', name: 'Dr. Chen', specialty: 'Neurology', isAvailable: Math.random() > 0.4 }] },
            { name: 'Dialysis Unit', doctors: [{ id: 'd3', name: 'Dr. Adams', specialty: 'Nephrology', isAvailable: true }] }
          ],
          operations: [
            { id: 'op1', room: 'OR-1', procedure: 'Angioplasty', time: '14:00', status: 'in-progress' },
            { id: 'op2', room: 'OR-2', procedure: 'Dialysis Session', time: '15:30', status: 'scheduled' }
          ],
          active_patients: Array.from({ length: 6 }).map((_, i) => ({
            id: `p-${id}-${i}`,
            status: i % 2 === 0 ? 'emergency' : 'stable',
            x: Math.random() * 80 + 10,
            y: Math.random() * 80 + 10,
            label: `P-${i}`
          })),
          alerts: []
        };
        this.emit("hospital-data", data);
      });
    }, 3000);
  }

  /**
   * Ambulance GPS Tracking Simulation
   */
  private startAmbulanceSimulation() {
    const ambulanceIds = ["AMB-01", "AMB-02", "AMB-03", "AMB-04"];
    setInterval(() => {
      const fleet: Ambulance[] = ambulanceIds.map((id) => ({
        id,
        status: Math.random() > 0.6 ? 'on-mission' : 'available',
        location: {
          x: Math.floor(Math.random() * 90) + 5,
          y: Math.floor(Math.random() * 80) + 10,
        },
        heading: Math.floor(Math.random() * 360),
        crew: ["Para-Smith", "Driver-Jones"],
        batteryLevel: Math.floor(Math.random() * 30) + 70,
      }));

      this.emit("ambulance-fleet", fleet);
    }, 2000); // Faster updates for smooth movement on the map
  }

  // Satisfy EventEmitter type requirements
  public off(event: string | symbol, listener: (...args: any[]) => void): this {
    return this.removeListener(event, listener);
  }
}

const socket = new MockSocket();
export default socket;
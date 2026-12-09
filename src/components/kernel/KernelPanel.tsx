import { useSimulation } from "../../context/useSimulation";
import { KernelLog } from "./KernelLog";

export function KernelPanel() {
  const { state } = useSimulation();

  return (
    <div className="card kernel-panel-card">
      <div className="card-header">
        <h3>Scheduler Event Log</h3>
        <span className="badge">{state.logs.length} Events</span>
      </div>
      <div className="card-body">
        <KernelLog />
      </div>
    </div>
  );
}

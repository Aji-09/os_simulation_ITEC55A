import { useState } from "react";
import { useSimulation } from "../../context/useSimulation";
import { ProcessForm } from "./ProcessForm";
import { ProcessDetails } from "./ProcessDetails";

export function ProcessManager() {
  const { state, removeProcess } = useSimulation();
  const [selectedPid, setSelectedPid] = useState<number | null>(state.processes[0]?.pid ?? null);

  const selectedProcess = state.processes.find((p) => p.pid === selectedPid) ?? null;

  return (
    <div className="process-manager-page">
      <div className="manager-grid">
        <div className="manager-col">
          <ProcessForm />
          <div className="card process-list-card">
            <div className="card-header">
              <h3>Process Queue List</h3>
              <span className="badge">{state.processes.length} Processes</span>
            </div>
            <div className="card-body">
              {state.processes.length === 0 ? (
                <p className="empty-message">No processes created.</p>
              ) : (
                <div className="tree-container">
                  {state.processes.map((proc) => (
                    <div
                      key={proc.pid}
                      className={`tree-node process-list-item ${proc.pid === selectedPid ? "selected" : ""}`}
                      onClick={() => setSelectedPid(proc.pid)}
                    >
                      <div className="process-list-info">
                        <span className="tree-pid">P{proc.pid}</span>
                        <span className="tree-name">{proc.name}</span>
                        <span className="tree-state">AT={proc.arrivalTime}, BT={proc.burstTime} [{proc.state}]</span>
                      </div>
                      <button
                        className="btn-sm btn-outline-danger"
                        onClick={(e) => {
                          e.stopPropagation();
                          removeProcess(proc.pid);
                        }}
                        disabled={state.currentTime > 0}
                        title={state.currentTime > 0 ? "Reset simulation to remove processes" : "Remove Process"}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="manager-col">
          <ProcessDetails process={selectedProcess} />
        </div>
      </div>
    </div>
  );
}

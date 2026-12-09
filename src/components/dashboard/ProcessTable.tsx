import { useSimulation } from "../../context/useSimulation";

export function ProcessTable() {
  const { state, removeProcess } = useSimulation();

  const getStatusClass = (status: string) => {
    switch (status) {
      case "Running": return "status-running";
      case "Ready": return "status-ready";
      case "Terminated": return "status-terminated";
      default: return "status-new";
    }
  };

  return (
    <div className="card process-table-card">
      <div className="card-header">
        <h3>Process Control Block (PCB) List</h3>
        <span className="badge">{state.processes.length} Processes</span>
      </div>
      <div className="card-body table-responsive">
        <table className="data-table">
          <thead>
            <tr>
              <th>PID</th>
              <th>Name</th>
              <th>Arrival</th>
              <th>Burst</th>
              <th>Remaining</th>
              <th>State</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {state.processes.map((p) => (
              <tr key={p.pid} className={p.pid === state.currentPid ? "row-active" : ""}>
                <td><strong>P{p.pid}</strong></td>
                <td>{p.name}</td>
                <td>{p.arrivalTime}</td>
                <td>{p.burstTime}</td>
                <td>{p.remainingTime}</td>
                <td>
                  <span className={`status-pill ${getStatusClass(p.state)}`}>
                    {p.state}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button
                      className="btn-sm btn-outline-danger"
                      onClick={() => removeProcess(p.pid)}
                      disabled={state.currentTime > 0}
                      title={state.currentTime > 0 ? "Reset simulation to remove processes" : "Remove Process"}
                    >
                      Remove
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

import type { ProcessRecord } from "../../types";
import { formatNumber } from "../../utils/metrics";

export function ProcessDetails({ process }: { process: ProcessRecord | null }) {
  if (!process) {
    return (
      <div className="card process-details-card">
        <div className="card-header">
          <h3>Process Scheduling Details (PCB)</h3>
        </div>
        <div className="card-body">
          <p className="empty-message">Select a process to view its scheduling state and timings.</p>
        </div>
      </div>
    );
  }

  const turnaroundTime = process.completionTime === null ? null : process.completionTime - process.arrivalTime;
  const waitingTime = turnaroundTime === null ? null : turnaroundTime - process.burstTime;
  const responseTime = process.firstStartTime === null ? null : process.firstStartTime - process.arrivalTime;

  return (
    <div className="card process-details-card">
      <div className="card-header">
        <h3>PCB Details: P{process.pid} ({process.name})</h3>
        <span className={`status-pill status-${process.state.toLowerCase()}`}>{process.state}</span>
      </div>
      <div className="card-body">
        <div className="details-grid">
          <div className="detail-item">
            <span className="label">PID:</span>
            <span className="val">{process.pid}</span>
          </div>
          <div className="detail-item">
            <span className="label">Arrival Time:</span>
            <span className="val">{process.arrivalTime}t</span>
          </div>
          <div className="detail-item">
            <span className="label">Burst Time:</span>
            <span className="val">{process.burstTime}t</span>
          </div>
          <div className="detail-item">
            <span className="label">Remaining:</span>
            <span className="val">{process.remainingTime}t</span>
          </div>
          <div className="detail-item">
            <span className="label">Executed:</span>
            <span className="val">{process.executedTime}t</span>
          </div>
          <div className="detail-item">
            <span className="label">First Start:</span>
            <span className="val">{formatNumber(process.firstStartTime)}</span>
          </div>
          <div className="detail-item">
            <span className="label">Completion:</span>
            <span className="val">{formatNumber(process.completionTime)}</span>
          </div>
          <div className="detail-item">
            <span className="label">Turnaround:</span>
            <span className="val">{formatNumber(turnaroundTime)}</span>
          </div>
          <div className="detail-item">
            <span className="label">Waiting:</span>
            <span className="val">{formatNumber(waitingTime)}</span>
          </div>
          <div className="detail-item">
            <span className="label">Response:</span>
            <span className="val">{formatNumber(responseTime)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

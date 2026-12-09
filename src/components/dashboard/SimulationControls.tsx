import { useState, useEffect, useRef } from "react";
import { useSimulation } from "../../context/useSimulation";
import type { SchedulingAlgorithm } from "../../types";

export function SimulationControls() {
  const { state, step, reset, setAlgorithm } = useSimulation();
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1000); // ms per step
  const timerRef = useRef<number | null>(null);

  const isRunning = isPlaying && !state.isComplete;

  useEffect(() => {
    if (!isRunning) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }
    timerRef.current = window.setInterval(() => {
      step();
    }, speed);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning, speed, step]);

  const handleAlgorithmChange = (algo: SchedulingAlgorithm) => {
    setAlgorithm(algo, state.quantum);
  };

  const handleQuantumChange = (q: number) => {
    if (q > 0) setAlgorithm("RR", q);
  };

  return (
    <div className="card simulation-controls-card">
      <div className="controls-row" style={{ padding: "20px 24px" }}>
        <div className="button-group">
          <button
            className="btn btn-primary"
            onClick={() => step()}
            disabled={state.isComplete || isRunning}
            style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="5 4 15 12 5 20 5 4"></polygon>
              <line x1="19" y1="5" x2="19" y2="19"></line>
            </svg>
            Step
          </button>

          <button
            className={`btn ${isRunning ? "btn-warning" : "btn-success"}`}
            onClick={() => setIsPlaying(!isRunning)}
            disabled={state.isComplete}
            style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}
          >
            {isRunning ? (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="6" y="4" width="4" height="16"></rect>
                  <rect x="14" y="4" width="4" height="16"></rect>
                </svg>
                Pause
              </>
            ) : (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="5 3 19 12 5 21 5 3"></polygon>
                </svg>
                Play
              </>
            )}
          </button>

          <button
            className="btn btn-danger"
            onClick={() => {
              setIsPlaying(false);
              reset();
            }}
            style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.73-5.73"></path>
            </svg>
            Reset
          </button>
        </div>

        <div className="setting-group">
          <label>Algorithm:</label>
          <select
            value={state.algorithm}
            onChange={(e) => handleAlgorithmChange(e.target.value as SchedulingAlgorithm)}
            disabled={isRunning}
          >
            <option value="FCFS">First-Come, First-Served (FCFS)</option>
            <option value="RR">Round Robin (RR)</option>
          </select>

          {state.algorithm === "RR" && (
            <div className="quantum-input">
              <label>Quantum:</label>
              <input
                type="number"
                min="1"
                max="20"
                value={state.quantum}
                onChange={(e) => handleQuantumChange(parseInt(e.target.value, 10) || 1)}
                disabled={isRunning}
              />
            </div>
          )}

          <div className="speed-input">
            <label>Speed:</label>
            <select
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
            >
              <option value={2000}>0.5x (Slow)</option>
              <option value={1000}>1x (Normal)</option>
              <option value={500}>2x (Fast)</option>
              <option value={200}>5x (Turbo)</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}

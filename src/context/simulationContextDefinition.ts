import { createContext } from "react";
import type { Simulation } from "../engine/Simulation";
import type { ProcessConfig, SchedulingAlgorithm, SimulationSnapshot } from "../types";

export interface SimulationContextValue {
  state: SimulationSnapshot;
  metrics: ReturnType<Simulation["getMetrics"]>;
  historyTimes: number[];
  addProcess: (config: Omit<ProcessConfig, "pid">) => void;
  removeProcess: (pid: number) => void;
  setAlgorithm: (algorithm: SchedulingAlgorithm, quantum?: number) => void;
  step: () => void;
  reset: () => void;
  rewind: (time: number) => void;
  refresh: () => void;
}

export const SimulationContext = createContext<SimulationContextValue | null>(null);

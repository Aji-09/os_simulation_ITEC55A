import type { ProcessState, SchedulingAlgorithm } from "../types";

export const PROCESS_STATES: ProcessState[] = [
  "New", "Ready", "Running", "Terminated",
];

export const SCHEDULING_ALGORITHMS: SchedulingAlgorithm[] = ["FCFS", "RR"];
export const DEFAULT_TIME_QUANTUM = 2;

export const DEFAULT_PROCESSES = [
  { pid: 1, name: "Registration", arrivalTime: 0, burstTime: 5 },
  { pid: 2, name: "Consultation", arrivalTime: 1, burstTime: 3 },
  { pid: 3, name: "Laboratory", arrivalTime: 2, burstTime: 4 },
];

export type ProcessState = "New" | "Ready" | "Running" | "Terminated";
export type SchedulingAlgorithm = "FCFS" | "RR";
export type LogLevel = "INFO" | "WARNING" | "ERROR";

export interface ProcessConfig {
  pid: number;
  name: string;
  arrivalTime: number;
  burstTime: number;
}

export interface ProcessRecord extends ProcessConfig {
  remainingTime: number;
  state: ProcessState;
  firstStartTime: number | null;
  completionTime: number | null;
  executedTime: number;
}

export interface GanttSegment {
  pid: number | null;
  startTime: number;
  endTime: number;
}

export interface KernelLogEntry {
  id: number;
  timestamp: number;
  level: LogLevel;
  message: string;
}

export interface ProcessMetrics {
  pid: number;
  arrivalTime: number;
  burstTime: number;
  completionTime: number | null;
  turnaroundTime: number | null;
  waitingTime: number | null;
  responseTime: number | null;
  remainingTime: number;
}

export interface SimulationSnapshot {
  currentTime: number;
  currentPid: number | null;
  processes: ProcessRecord[];
  readyQueue: number[];
  ganttChart: GanttSegment[];
  logs: KernelLogEntry[];
  contextSwitches: number;
  algorithm: SchedulingAlgorithm;
  quantum: number;
  quantumUsed: number;
  isComplete: boolean;
  explanation: string;
}

export interface SchedulingInput {
  pid: number;
  arrivalTime: number;
  burstTime: number;
}

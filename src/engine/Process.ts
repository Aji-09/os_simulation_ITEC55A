import type { ProcessConfig, ProcessRecord, ProcessState } from "../types";

export class Process {
  static create(config: ProcessConfig): ProcessRecord {
    return {
      ...config,
      remainingTime: config.burstTime,
      state: "New",
      firstStartTime: null,
      completionTime: null,
      executedTime: 0,
    };
  }

  static setState(process: ProcessRecord, state: ProcessState): ProcessRecord {
    return {
      ...process,
      state,
    };
  }
}

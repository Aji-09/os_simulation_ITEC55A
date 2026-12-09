import type { KernelLogEntry, LogLevel } from "../types";

export class Kernel {
  logs: KernelLogEntry[] = [];
  private nextLogId = 1;

  log(message: string, timestamp: number, level: LogLevel = "INFO"): void {
    this.logs = [
      { id: this.nextLogId++, timestamp, level, message },
      ...this.logs,
    ];
  }

  contextSwitch(previousPid: number | null, nextPid: number | null, timestamp: number): void {
    if (previousPid === nextPid) return;
    this.log(
      `Context switch: ${previousPid === null ? "Idle" : `P${previousPid}`} → ${nextPid === null ? "Idle" : `P${nextPid}`}`,
      timestamp,
    );
  }
}

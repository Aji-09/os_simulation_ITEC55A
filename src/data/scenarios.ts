export interface ScenarioMapping {
  osTerm: string;
  storyTerm: string;
  explanation: string;
}

export const scenario = {
  name: "Health Center",
  description: "A health center schedules patient visits through registration, consultation, and laboratory services using FCFS or Round Robin.",
  mappings: [
    { osTerm: "Process", storyTerm: "Patient visit", explanation: "Each patient visit is a CPU task with an arrival time and burst time." },
    { osTerm: "CPU", storyTerm: "Available service staff", explanation: "The CPU serves one selected process at a time." },
    { osTerm: "Ready Queue", storyTerm: "Patients waiting in line", explanation: "Processes that have arrived and are waiting for the CPU sit in a FIFO queue." },
    { osTerm: "FCFS", storyTerm: "First-come, first-served line", explanation: "Each patient completes their full service burst in arrival order without preemption." },
    { osTerm: "Round Robin (Quantum)", storyTerm: "Timed consultation turn", explanation: "Each patient gets a fixed time slice; if unfinished, they return to the back of the queue." },
    { osTerm: "Context Switch", storyTerm: "Staff switches to another patient", explanation: "The CPU switches execution from one process to the next." },
  ] satisfies ScenarioMapping[],
};
